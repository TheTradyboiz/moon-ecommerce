/**
 * TODO
 * feat: verification emails
 *
 */

import { z } from "zod";

type SuccessCode = "user-created";

interface Response {
    userId: number;
}

const Schema = z.object({
    firstName: z
        .string()
        .min(1)
        .max(100)
        .transform(str => sanitizeString(str)),
    lastName: z.string().max(100),
    email: z.email().max(255),
    phoneCode: z
        .string()
        .min(1)
        .regex(CONSTANTS.VALIDATION.PHONE_COUNTRY_CODE_REGEX),
    phoneNumber: z
        .string()
        .min(1)
        .max(20)
        .regex(CONSTANTS.VALIDATION.PHONE_REGEX),
    password: z.string().min(1).min(6),
    confirmPassword: z.string().min(1),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Response> => {
        const requestIP = getClientIP(event);

        if (await isRateLimited(requestIP, "register")) {
            throw createError({
                statusCode: 400,
                statusMessage: "too_many_requests",
            });
        }

        const data = await readValidatedBody(event, Schema.parse);

        if (data.password !== data.confirmPassword) {
            throw createError({
                statusCode: 400,
                statusMessage: "passwords_do_not_match_error",
            });
        }

        const [emailInUse] = await useDrizzle()
            .select()
            .from(tables.users)
            .where(eq(tables.users.email, data.email));

        if (emailInUse) {
            throw createError({
                statusCode: 400,
                statusMessage: "email_already_in_use_error",
            });
        }

        const passwordHash = await hashPassword(data.password);

        const [user] = await useDrizzle()
            .insert(tables.users)
            .values({
                email: data.email,
                firstName: data.firstName,
                lastName: data.lastName,
                phone: `${data.phoneCode}${data.phoneNumber}`,
                passwordHash,
            })
            .returning();

        if (!user) {
            throw createError({
                statusCode: 500,
                statusMessage: "user_create_error",
            });
        }

        return {
            code: "user-created",
            userId: user.id,
        };
    },
);
