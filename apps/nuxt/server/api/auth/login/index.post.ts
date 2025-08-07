import type { UserSession } from "nuxt-auth-utils";
import { z } from "zod";

type SuccessCode = "user-logged";

const Schema = z.object({
    email: z.email().max(255),
    password: z.string().min(1).min(6),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode> => {
        const requestIP = getClientIP(event);

        if (await isRateLimited(requestIP, "login")) {
            throw createError({
                statusCode: 400,
                statusMessage: "too_many_requests",
            });
        }

        const data = await readValidatedBody(event, Schema.parse);

        const [user] = await useDrizzle()
            .select()
            .from(tables.users)
            .where(eq(tables.users.email, data.email))
            .limit(1);

        if (!user) {
            throw createError({
                statusCode: 400,
                statusMessage: "user_not_exists_error",
            });
        }

        const isValid = await verifyPassword(user.passwordHash, data.password);

        if (!isValid) {
            throw createError({
                statusCode: 400,
                statusMessage: "incorrect_password_error",
            });
        }

        await ShoppingBag.getOrCreate({ userId: user.id });

        await setUserSession(event, {
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                name: user.firstName,
            },
            loggedInAt: Date.now(),
        } satisfies UserSession);

        return {
            code: "user-logged",
        };
    },
);
