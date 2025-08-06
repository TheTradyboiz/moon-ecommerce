import { z } from "zod";

type SuccessCode = "user-created";

const Schema = z.object({
    firstName: z
        .string()
        .min(1)
        .max(100)
        .transform((str) => sanitizeString(str)),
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
    async (event): ServerResponse.Async<SuccessCode> => {
        const requestIP = getClientIP(event);

        if (await isRateLimited(requestIP, "register"))
            throw createError({
                statusCode: 400,
                statusMessage: "too_many_requests",
            });

        const data = await readValidatedBody(event, Schema.parse);

        if (data.password !== data.confirmPassword)
            throw createError({
                statusCode: 400,
                statusMessage: "passwords_do_not_match_error",
            });

        const [emailInUse] = await useDrizzle()
            .select()
            .from(tables.users)
            .where(eq(tables.users.email, data.email));

        if (emailInUse)
            throw createError({
                statusCode: 400,
                statusMessage: "email_already_in_use_error",
            });

        const signUp = await auth.api.signUpEmail({
            body: {
                name: `${data.firstName} ${data.lastName}`.trim(),
                email: data.email,
                password: data.password,
            },
        });

        console.log(signUp)

        if (!signUp.user.id)
            throw createError({
                statusCode: 500,
                statusMessage: "insert_error",
            });

        const [userInformation] = await useDrizzle()
            .insert(tables.usersInformation)
            .values({
                userId: signUp.user.id,
                firstName: data.firstName,
                lastName: data.lastName,
                phone: data.phoneCode,
            })
            .returning();

        if (!userInformation)
            throw createError({
                statusCode: 500,
                statusMessage: "insert_error",
            });

        return {
            code: "user-created",
        };
    },
);
