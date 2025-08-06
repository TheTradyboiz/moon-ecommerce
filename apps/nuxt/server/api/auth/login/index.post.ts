import { z } from "zod";

type SuccessCode = "user-logged";

const Schema = z.object({
    email: z.email().max(255),
    password: z.string().min(1).min(6),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode> => {
        const requestIP = getClientIP(event);

        if (await isRateLimited(requestIP, "login"))
            throw createError({
                statusCode: 400,
                statusMessage: "too_many_requests",
            });

        const data = await readValidatedBody(event, Schema.parse);

        const [user] = await useDrizzle()
            .select()
            .from(tables.users)
            .where(eq(tables.users.email, data.email))
            .limit(1);

        if (!user)
            throw createError({
                statusCode: 400,
                statusMessage: "user_not_exists_error",
            });

        await auth.api.signInEmail({
            body: {
                email: data.email,
                password: data.password,
            },
        });

        return { code: "user-logged" };
    },
);
