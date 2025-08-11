import { z } from "zod";

type SuccessCode = "collection-sent";

interface Schema {
    data: Prettify<
        Models.Collection.Base & {
            productCount: number;
            mainImage: Models.Image.Base;
            images: Models.Image.Base[];
        }
    >;
}

const Parameters = z.object({
    id: z.coerce.number(),
});

export default defineWrappedCachedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const params = getRouterParams(event);

        const { id } = Parameters.parse(params);

        const rawCollection = await Collections.get({ id });

        if (!rawCollection) {
            throw createError({
                statusCode: 400,
                statusMessage: "object_not_found",
            });
        }

        const imagesIds = Array.from(
            new Set(rawCollection.banners.map((banner) => banner.imageId)),
        );

        const images = await Images.getInArray(imagesIds);

        const imagesMap = Images.toMap(images);

        const mainImage = await processImage(
            Images.getMainImage(rawCollection.banners, imagesMap),
            "hero",
        );

        const processedImages = await Promise.all(
            images
                .filter((image) => image.id !== mainImage.id)
                .map((image) => processImage(image, "hero")),
        );

        return {
            code: "collection-sent",
            data: {
                id: rawCollection.id,
                status: rawCollection.status,
                updatedAt: rawCollection.updatedAt,
                createdAt: rawCollection.createdAt,
                activeUntil: rawCollection.activeUntil,
                productCount: rawCollection.products.length,
                translations: rawCollection.translations.map((translation) => ({
                    name: translation.name,
                    description: translation.description,
                    longDescription: translation.longDescription,
                    locale: translation.locale,
                })),
                mainImage,
                images: processedImages,
                ratings: {
                    average: calculateAverage(
                        rawCollection.ratings.map((rating) => rating.value),
                        1,
                        0,
                    ),
                    count: rawCollection.ratings.length,
                },
            },
        };
    },
    {
        maxAge: 300,
        staleMaxAge: 86400,
        swr: true,
        getKey(event) {
            const { id } = getRouterParams(event);
            return CACHE_KEYS.GET_COLLECTIONS_ID(id);
        },
    },
);
