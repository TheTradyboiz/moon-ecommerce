export const ShoppingBag = {
    async getOrCreate({ userId }: Pick<Models.ShoppingBag.Insert, "userId">) {
        const [shoppingBag] = await useDrizzle()
            .select()
            .from(tables.shoppingBag)
            .where(eq(tables.shoppingBag.userId, userId))
            .limit(1);

        if (shoppingBag)
            return shoppingBag;

        const [createdShoppingBag] = await useDrizzle()
            .insert(tables.shoppingBag)
            .values({ userId })
            .returning();

        if (!createdShoppingBag) {
            throw createError({
                statusCode: 500,
                statusMessage: "insert_shopping_bag_error",
            });
        }

        return createdShoppingBag;
    },

    async clear({ id }: Pick<Models.ShoppingBag.Select, "id">) {
        await useDrizzle()
            .delete(tables.shoppingBagProducts)
            .where(eq(tables.shoppingBagProducts.shoppingBagId, id));
    },
};
