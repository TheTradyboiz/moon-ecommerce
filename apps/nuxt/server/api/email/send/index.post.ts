import type { Component } from "vue";
import { renderToString } from "@vue/server-renderer";
import { createTransport } from "nodemailer";
import { createSSRApp, defineAsyncComponent } from "vue";
import { z } from "zod";

type SuccessCode = "email-sent";

interface Schema {
    response: string;
}

const DataSchema = z.object({
    to: z.email().max(255),
    subject: z.string().min(1),
    component: z.string().min(1),
    props: z.record(z.string(), z.unknown()),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const requestIP = getClientIP(event);

        if (await isRateLimited(requestIP, "email:sent")) {
            throw createError({
                statusCode: 427,
                statusMessage: "too_many_requests",
            });
        }

        const data = await readValidatedBody(event, DataSchema.parse);

        const runtimeConfig = useRuntimeConfig();

        const transporter = createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false,
            auth: {
                user: runtimeConfig.gmailUser,
                pass: runtimeConfig.gmailAppPassword,
            },
        });

        const component: Component = defineAsyncComponent({
            loader: () => import(`~/components/emails/${data.component}.vue`),
        });
        const app = createSSRApp(component, data.props);
        const content = await renderToString(app);

        return new Promise((resolve, reject) => {
            transporter.sendMail(
                {
                    from: `${runtimeConfig.public.pageName}@no-reply.com`,
                    to: data.to,
                    subject: data.subject,
                    html: content,
                },
                (error, info) => {
                    if (error)
                        reject(new Error("email-sending-failed"));
                    resolve({ code: "email-sent", response: info.response });
                },
            );
        });
    },
);
