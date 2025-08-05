import { z } from "zod";
import type { User } from "nuxt-auth-utils";

type SuccessCode = "collection-updated";

const Translation = z.object({
    name: z.string(),
    locale: z.string(),
    description: z.string().nullable(),
    longDescription: z.string().nullable(),
});

const BodySchema = z.object({
    id: z.coerce.number(),
    translations: z.array(Translation),
    status: z.enum(tables.collectionStatus.enumValues),
    activeUntil: z
        .string()
        .nullable()
        .transform((value) => {
            if (!value) return null;
            return new Date(value);
        }),
    images: z.array(z.coerce.number()),
    mainImage: z.coerce.number().optional(),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode> => {
        const session = await Users.getSession(event);
        const user = await Users.get({ id: (session.user as User).id });

        if (!Users.hasPermission(user, "update", "collections"))
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });

        const body = await readValidatedBody(event, BodySchema.parse);

        const collection = await useDrizzle().query.collections.findFirst({
            with: {
                banners: true,
                translations: true,
            },
            where: eq(tables.collections.id, body.id),
        });

        if (!collection)
            throw createError({
                statusCode: 400,
                statusMessage: "object_not_found",
            });

        await useDrizzle().transaction(async (tx) => {
            const translations = collection.translations
                .map<Models.Collection.Translation.Insert | undefined>(
                    (translation) => {
                        const matchTranslation = body.translations.find(
                            (t) => t.locale === translation.locale,
                        );

                        console.log(matchTranslation);

                        if (!matchTranslation) return;

                        return {
                            ...translation,
                            ...matchTranslation,
                            id: translation.id,
                            collectionId: body.id,
                        };
                    },
                )
                .filter((translation) => translation !== undefined);

            console.log(translations);

            const mainImage = collection.banners.find(
                (image) => image.isPrimary,
            );

            const images = collection.banners.filter(
                (image) => !image.isPrimary,
            );

            await tx
                .update(tables.collections)
                .set({
                    status: body.status,
                    activeUntil: body.activeUntil,
                })
                .where(eq(tables.collections.id, body.id));

            await Promise.all(
                translations.map((translation) =>
                    tx
                        .update(tables.collectionsTranslations)
                        .set({
                            name: translation.name,
                            locale: translation.locale,
                            description: translation.description,
                            longDescription: translation.longDescription,
                        })
                        .where(
                            and(
                                eq(
                                    tables.collectionsTranslations.id,
                                    translation.id,
                                ),
                                eq(
                                    tables.collectionsTranslations.collectionId,
                                    translation.collectionId,
                                ),
                            ),
                        ),
                ),
            );

            if (
                mainImage &&
                body.mainImage &&
                mainImage.imageId !== body.mainImage
            ) {
                await tx
                    .update(tables.collectionsBanners)
                    .set({ isPrimary: false })
                    .where(
                        and(
                            eq(tables.collectionsBanners.collectionId, body.id),
                            eq(
                                tables.collectionsBanners.imageId,
                                mainImage.imageId,
                            ),
                        ),
                    );

                await tx
                    .insert(tables.collectionsBanners)
                    .values({
                        collectionId: body.id,
                        imageId: body.mainImage,
                        isPrimary: true,
                    })
                    .onConflictDoUpdate({
                        target: [
                            tables.collectionsBanners.collectionId,
                            tables.collectionsBanners.imageId,
                        ],
                        set: {
                            isPrimary: true,
                        },
                    });
            }

            if (!body.mainImage)
                await tx
                    .update(tables.collectionsBanners)
                    .set({ isPrimary: false })
                    .where(eq(tables.collectionsBanners.collectionId, body.id));

            const originalImages = new Set(
                images.map((image) => image.imageId),
            );

            const newImages = new Set(body.images);

            const imagesToDelete = originalImages.difference(newImages);
            const imagesToInsert = newImages.difference(originalImages);

            if (imagesToDelete.size > 0)
                await Promise.all(
                    Array.from(imagesToDelete).map((imageId) =>
                        tx
                            .delete(tables.collectionsBanners)
                            .where(
                                and(
                                    eq(
                                        tables.collectionsBanners.collectionId,
                                        body.id,
                                    ),
                                    eq(
                                        tables.collectionsBanners.imageId,
                                        imageId,
                                    ),
                                ),
                            ),
                    ),
                );

            if (imagesToInsert.size > 0)
                await Promise.all(
                    Array.from(imagesToInsert).map((imageId) =>
                        tx.insert(tables.collectionsBanners).values({
                            collectionId: body.id,
                            imageId,
                            isPrimary: false,
                        }),
                    ),
                );
        });

        await Promise.all([
            CACHE.Invalidate("cache", "handlers", CACHE_KEYS.GET_COLLECTIONS()),
            CACHE.Invalidate(
                "cache",
                "handlers",
                CACHE_KEYS.GET_COLLECTIONS_ID(body.id.toString()),
            ),
        ]);

        return {
            code: "collection-updated",
        };
    },
);
