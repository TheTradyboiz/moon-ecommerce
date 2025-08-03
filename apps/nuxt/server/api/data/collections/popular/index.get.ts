import { z } from "zod";

type SuccessCode = "collections-sent";

interface Schema {
    data: Prettify<
        Models.Collection.Base & { productCount: string | number }
    >[];
}

const QuerySchema = z.object({
    count: z.coerce.number().optional().default(4),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const query = getQuery(event);
        const { count: limit } = QuerySchema.parse(query);

        const collections = await Collections.getPopulars({ limit: limit * 2 });

        const data = collections
            .map((collection) => ({
                id: collection.id,
                status: collection.status,
                updatedAt: collection.updatedAt,
                createdAt: collection.createdAt,
                activeUntil: collection.activeUntil,
                productCount: collection.products.length,
                translations:
                    collection.translations.map<Models.Collection.Translation.Base>(
                        (t) => ({
                            locale: t.locale,
                            name: t.name,
                            description: t.description,
                            longDescription: t.longDescription,
                        }),
                    ),
                ratings: {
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

                const normalizedRatingA = a.ratings.average * 20;
                const normalizedRatingB = b.ratings.average * 20;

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
