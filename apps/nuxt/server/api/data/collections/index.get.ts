import { pipe } from "effect";

type SuccessCode = "collections-sent";

interface Schema {
    data: Prettify<
        Models.Collection.Base & {
            mainImage:
                | { image: Models.Image.Base; isPrimary: boolean }
                | undefined;
            images: { image: Models.Image.Base }[];
            productCount: number;
        }
    >[];
}

export default defineWrappedResponseHandler(
    async (): ServerResponse.Async<SuccessCode, Schema> => {
        const collections = await useDrizzle().query.collections.findMany({
            with: {
                translations: true,
                banners: true,
                products: {
                    columns: {
                        productId: true,
                    },
                },
                ratings: { columns: { value: true } },
            },
            orderBy: desc(tables.collections.createdAt),
        });

        const imagesIds = Array.from(
            new Set(
                collections.flatMap((collection) =>
                    collection.banners.map((banner) => banner.imageId),
                ),
            ),
        );

        const images = await useDrizzle()
            .select()
            .from(tables.images)
            .where(inArray(tables.images.id, imagesIds));

        const imagesMap = new Map(images.map((img) => [img.id, img]));

        const data = await Promise.all(
            collections.map(async (collection) => {
                const images = collection.banners
                    .map((banner) => {
                        const image = imagesMap.get(banner.imageId);
                        return image ? { ...banner, image } : null;
                    })
                    .filter((img) => img !== null);

                const processedImages = await Promise.all(
                    images.map(async (image) => {
                        if (!image.image) return null;

                        const processedImage = await processImage(image.image);

                        return { ...image, image: processedImage };
                    }),
                );

                const filteredImages = processedImages.filter(
                    (banner) => banner !== null,
                );

                const translations = collection.translations.map(
                    (translation) => ({
                        name: translation.name,
                        description: translation.description,
                        locale: translation.locale,
                    }),
                );

                const mainImage = pipe(
                    filteredImages.find((image) => image.isPrimary),
                    (image) => {
                        if (!image) return undefined;

                        return {
                            image: image.image,
                            isPrimary: image.isPrimary,
                        };
                    },
                );

                const restImages = filteredImages
                    .filter((image) => !image.isPrimary)
                    .map((image) => ({ image: image.image }));

                return {
                    id: collection.id,
                    status: collection.status,
                    createdAt: collection.createdAt,
                    activeUntil: collection.activeUntil,
                    productCount: collection.products.length,
                    rating: {
                        average: calculateAverage(
                            collection.ratings.map((rating) => rating.value),
                            1,
                            0,
                        ),
                        count: collection.ratings.length,
                    },
                    mainImage: mainImage,
                    images: restImages,
                    translations,
                };
            }),
        );

        return {
            code: "collections-sent",
            data,
        };
    },
);
