export const Collections = {
    exists({ id }: Pick<Models.Collection.Base, "id">) {
        return useDrizzle()
            .select()
            .from(tables.collections)
            .where(eq(tables.collections.id, id))
            .limit(1);
    },

    get({ id }: Pick<Models.Collection.Base, "id">) {
        return useDrizzle().query.collections.findFirst({
            with: {
                translations: true,
                banners: true,
                products: { columns: { productId: true } },
                ratings: { columns: { value: true } },
            },
            where: eq(tables.collections.id, id),
        });
    },

    getAll() {
        return useDrizzle().query.collections.findMany({
            with: {
                translations: true,
                banners: true,
                ratings: { columns: { value: true } },
                products: {
                    columns: {
                        productId: true,
                    },
                },
            },
            orderBy: desc(tables.collections.createdAt),
        });
    },

    getPopulars({ limit }: { limit: number }) {
        return useDrizzle().query.collections.findMany({
            with: {
                translations: true,
                products: {
                    columns: { productId: true },
                },
                ratings: { columns: { value: true } },
            },
            where: eq(tables.collections.status, "active"),
            limit: limit * 2,
        });
    },
};
