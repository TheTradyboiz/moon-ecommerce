import { object, z } from "zod";
import type { User } from "nuxt-auth-utils";

type SuccessCode = "order-sent";

const Parameters = z.object({
    id: z.coerce.number(),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode> => {
        const session = await Users.getSession(event);
        const user = await Users.get({ id: (session.user as User).id });

        const params = getRouterParams(event);
        const { id } = Parameters.parse(params);

        const [order] = await useDrizzle()
            .select()
            .from(tables.orders)
            .where(
                and(
                    eq(tables.orders.id, id),
                    eq(tables.orders.userId, user.id),
                ),
            )
            .limit(1);

        if (!object)
            throw createError({
                statusCode: 404,
                statusMessage: "object_not_found",
            });

        if (!Users.hasPermission(user, "view", "orders", order))
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });

        const orderProducts = await useDrizzle()
            .select()
            .from(tables.ordersProducts)
            .where(eq(tables.ordersProducts.orderId, order.id));

        const products = await useDrizzle().query.products.findMany({
            with: {
                translations: true,
                images: true,
                categories: true,
            },
        });

        return {
            code: "order-sent",
        };
    },
);
