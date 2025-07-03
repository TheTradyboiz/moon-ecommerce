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
        rating: {
            average: number;
            count: number;
        };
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
                ratings: { columns: { value: true } },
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
                rating: {
                    average: calculateAverage(
                        collection.ratings.map((rating) => rating.value),
                        1,
                        0,
                    ),
                    count: collection.ratings.length,
                },
            }))
            .sort((a, b) => {
                const PRODUCT_WEIGHT = 0.4;
                const RATING_WEIGHT = 0.6;

                const normalizedRatingA = a.rating.average * 20;
                const normalizedRatingB = b.rating.average * 20;

                const scoreA =
                    a.productCount * PRODUCT_WEIGHT +
                    normalizedRatingA * RATING_WEIGHT;
                const scoreB =
                    b.productCount * PRODUCT_WEIGHT +
                    normalizedRatingB * RATING_WEIGHT;

                return scoreB - scoreA;
            })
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
