import type { User } from "nuxt-auth-utils";

type SuccessCode = "product-count-sent";

interface Schema {
    data: {
        count: number;
    };
}

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const session = await getUserSession(event);

        if (!session || !(session.user as User | undefined))
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });

        const shoppingBag = await ShoppingBag.getOrCreate({
            userId: (session.user as User).id,
        });

        const [countResult] = await useDrizzle()
            .select({ count: count() })
            .from(tables.shoppingBagProducts)
            .where(
                eq(tables.shoppingBagProducts.shoppingBagId, shoppingBag.id),
            );

        if (!countResult)
            throw createError({
                statusCode: 500,
                statusMessage: "internal_server_error",
            });

        return {
            code: "product-count-sent",
            data: countResult,
        };
    },
);
