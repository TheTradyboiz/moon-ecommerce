export const Products = {
    exists({ id }: Pick<Models.Product.Base, "id">) {
        return useDrizzle()
            .select()
            .from(tables.products)
            .where(eq(tables.products.id, id))
            .limit(1);
    },
};
