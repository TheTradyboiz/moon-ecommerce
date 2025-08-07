import type { H3Event } from "h3";
import type { User } from "nuxt-auth-utils";

interface Options {
    throwIfNotExists: boolean;
}

export const Users = {
    async get({
        id,
        options,
    }: Pick<Models.User.Select, "id"> & { options?: Options }) {
        const { throwIfNotExists = true } = options ?? {};

        const [existingUser] = await useDrizzle()
            .select()
            .from(tables.users)
            .where(eq(tables.users.id, id))
            .limit(1);

        if (!existingUser && throwIfNotExists) {
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });
        }

        return existingUser;
    },

    async getSession(event: H3Event, options?: Options) {
        const { throwIfNotExists = true } = options ?? {};
        const session = await getUserSession(event);

        if (
            (!session || !(session.user as User | undefined))
            && throwIfNotExists
        ) {
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });
        }

        return session;
    },

    hasPermission,
    filterByPermission,
};
