import type { User } from "nuxt-auth-utils";
import z from "zod";

type SuccessCode = "product-added" | "product-updated";

const BodySchema = z.object({
    productId: z.coerce.number(),
    quantity: z.coerce.number().optional().default(1),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode> => {
        const session = await getUserSession(event);

        if (!session || !(session.user as User | undefined))
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });

        const { productId, quantity } = await readValidatedBody(
            event,
            BodySchema.parse,
        );

        if (quantity <= 0)
            throw createError({
                statusCode: 400,
                statusMessage: "invalid_data",
            });

        const shoppingBag = await ShoppingBag.getOrCreate({
            userId: (session.user as User).id,
        });

        const [existing] = await useDrizzle()
            .select()
            .from(tables.shoppingBagProducts)
            .where(
                and(
                    eq(
                        tables.shoppingBagProducts.shoppingBagId,
                        shoppingBag.id,
                    ),
                    eq(tables.shoppingBagProducts.productId, productId),
                ),
            )
            .limit(1);

        if (!existing) {
            await useDrizzle()
                .insert(tables.shoppingBagProducts)
                .values({ productId, shoppingBagId: shoppingBag.id, quantity });

            return {
                code: "product-added",
            };
        }

        await useDrizzle()
            .update(tables.shoppingBagProducts)
            .set({ quantity })
            .where(
                and(
                    eq(
                        tables.shoppingBagProducts.shoppingBagId,
                        shoppingBag.id,
                    ),
                    eq(tables.shoppingBagProducts.productId, productId),
                ),
            );

        return {
            code: "product-updated",
        };
    },
);
