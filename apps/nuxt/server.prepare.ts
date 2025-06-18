import { defineNuxtPrepareHandler } from "nuxt-prepare/config";
import { createError } from "h3";
import { z } from "zod";

export default defineNuxtPrepareHandler(() => {
    const EnvSchema = z.object({
        DATABASE_URL: z.string(),
        BASE_URL: z.string().url(),
        PAGE_NAME: z.string().min(1),
        NUXT_SESSION_PASSWORD: z.string().min(1),
        GMAIL_USER: z.string().min(1),
        GMAIL_APP_PASSWORD: z.string().min(1),
    });

    const result = EnvSchema.safeParse(process.env);

    if (!result.success)
        throw createError({
            statusCode: 500,
            statusMessage: `Missing environment variables:\n
                ${result.error.issues
                    .filter((issue) => issue.path)
                    .map((issue) => ` - ${issue.path}: ${issue.message}`)
                    .join("\n")}
            `,
        });

    return {};
});
