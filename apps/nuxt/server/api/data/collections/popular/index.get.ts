import { z } from "zod";

type SuccessCode = "collections-sent";

interface Schema {
    data: {
        id: number;
        status: "active" | "inactive" | "soon";
        createdAt: Date;
        productCount: string | number;
        translations: {
            locale: string;
            name: string;
            description: string | null;
        }[];
    }[];
}

const QuerySchema = z.object({
    count: z.coerce.number().optional().default(4),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const query = getQuery(event);
        const { count: limit } = QuerySchema.parse(query);

        const collections = await useDrizzle().query.collections.findMany({
            with: {
                translations: true,
                products: {
                    columns: { productId: true },
                },
            },
            where: eq(tables.collections.status, "active"),
            limit: limit * 2,
        });

        const data = collections
            .map((collection) => ({
                id: collection.id,
                status: collection.status,
                createdAt: collection.createdAt,
                productCount: collection.products.length,
                translations: collection.translations.map((t) => ({
                    locale: t.locale,
                    name: t.name,
                    description: t.description,
                })),
            }))
            .sort((a, b) => b.productCount - a.productCount)
            .slice(0, limit)
            .map((collection) => ({
                ...collection,
                productCount: formatCount(collection.productCount, "round"),
            }));

        return {
            code: "collections-sent",
            data,
        };
    },
);
