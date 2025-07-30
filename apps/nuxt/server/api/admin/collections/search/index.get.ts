import { z } from "zod";
import { pipe } from "effect";
import type { User } from "nuxt-auth-utils";

type SuccessCode = "collections-sent";

interface Schema {
    data: Models.Collection.Base[];
}

const QuerySchema = z.object({
    searchValue: z.string(),
    locale: z.string(),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const session = await Users.getSession(event);
        const user = await Users.get({ id: (session.user as User).id });

        if (!Users.hasPermission(user, "view", "collections"))
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });

        const { searchValue, locale } = QuerySchema.parse(getQuery(event));

        const likeQuery = `%${searchValue}%`;
        const maybeId = isNaN(Number(searchValue)) ? -1 : Number(searchValue);

        if (!searchValue) {
            const collections = pipe(
                await useDrizzle().query.collections.findMany({
                    with: {
                        translations: true,
                        ratings: { columns: { value: true } },
                    },
                }),
                (items) =>
                    items.map<Models.Collection.Base>((collection) => ({
                        ...collection,
                        ratings: {
                            average: calculateAverage(
                                collection.ratings.map(
                                    (rating) => rating.value,
                                ),
                                1,
                                0,
                            ),
                            count: collection.ratings.length,
                        },
                    })),
            );

            return {
                code: "collections-sent",
                data: collections,
            };
        }

        const collections = pipe(
            await useDrizzle().query.collections.findMany({
                with: {
                    translations: {
                        where: and(
                            eq(tables.collectionsTranslations.locale, locale),
                            or(
                                ilike(
                                    tables.collectionsTranslations.name,
                                    likeQuery,
                                ),
                                ilike(
                                    tables.collectionsTranslations.description,
                                    likeQuery,
                                ),
                                ilike(
                                    tables.collectionsTranslations
                                        .longDescription,
                                    likeQuery,
                                ),
                            ),
                        ),
                    },
                    ratings: { columns: { value: true } },
                },
                where: or(
                    eq(tables.collections.id, maybeId),
                    ilike(sql`${tables.collections.status}::text`, likeQuery),
                ),
            }),
            (items) =>
                items.map<Models.Collection.Base>((collection) => ({
                    ...collection,
                    ratings: {
                        average: calculateAverage(
                            collection.ratings.map((rating) => rating.value),
                            1,
                            0,
                        ),
                        count: collection.ratings.length,
                    },
                })),
        );

        return {
            code: "collections-sent",
            data: collections,
        };
    },
);
