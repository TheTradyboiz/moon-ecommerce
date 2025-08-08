import process from "node:process";
import { consola } from "consola";
import { createError } from "h3";
import { defineNuxtPrepareHandler } from "nuxt-prepare/config";
import { z } from "zod";
import { seed } from "./server/utils/seed";

export default defineNuxtPrepareHandler(async () => {
    const EnvSchema = z.object({
        DATABASE_URL: z.string(),
        BASE_URL: z.string().url(),
        PAGE_NAME: z.string().min(1),
        NUXT_SESSION_PASSWORD: z.string().min(1),
        GMAIL_USER: z.string().min(1),
        GMAIL_APP_PASSWORD: z.string().min(1),
        ENABLE_MOCK_DATA: z
            .enum(["0", "1"])
            .transform(value => value === "1")
            .optional()
            .default(false),
    });

    const result = EnvSchema.safeParse(process.env);

    if (!result.success) {
        throw createError({
            statusCode: 500,
            statusMessage: `Missing environment variables:\n
                ${result.error.issues
                    .filter(issue => issue.path)
                    .map(issue => ` - ${issue.path}: ${issue.message}`)
                    .join("\n")}
            `,
        });
    }

    if (result.data.ENABLE_MOCK_DATA) {
        consola.info("Calling seed script");
        await seed();
    }

    return {};
});
