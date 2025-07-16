import type { User } from "nuxt-auth-utils";

type SuccessCode = "address-sent";

interface Schema {
    data: Models.User.Address.Select[];
}

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const session = await getUserSession(event);

        if (!session || !(session.user as User | undefined))
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });

        const data = await useDrizzle()
            .select()
            .from(tables.userAddresses)
            .where(eq(tables.userAddresses.userId, (session.user as User).id));

        return {
            code: "address-sent",
            data,
        };
    },
);
