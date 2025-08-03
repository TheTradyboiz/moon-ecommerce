type SuccessCode = "collections-sent";

interface Schema {
    data: Prettify<
        Models.Collection.Base & {
            mainImage: Models.Image.Base;
            productCount: number;
        }
    >[];
}

export default defineWrappedCachedResponseHandler(
    async (): ServerResponse.Async<SuccessCode, Schema> => {
        const collections = await Collections.getAll();

        const imagesIds = Array.from(
            new Set(
                collections.flatMap((collection) =>
                    collection.banners.map((banner) => banner.imageId),
                ),
            ),
        );

        const images = await Images.getInArray(imagesIds);

        const imagesMap = Images.toMap(images);

        const data = await Promise.all(
            collections.map(
                async (collection): Promise<ArrayType<Schema["data"]>> => {
                    const mainImage = await processImage(
                        Images.getMainImage(collection.banners, imagesMap),
                        "full",
                    );

                    const translations =
                        collection.translations.map<Models.Collection.Translation.Base>(
                            (translation) => ({
                                name: translation.name,
                                description: translation.description,
                                longDescription: translation.longDescription,
                                locale: translation.locale,
                            }),
                        );

                    return {
                        id: collection.id,
                        status: collection.status,
                        updatedAt: collection.updatedAt,
                        createdAt: collection.createdAt,
                        activeUntil: collection.activeUntil,
                        productCount: collection.products.length,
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
                        mainImage,
                        translations,
                    };
                },
            ),
        );

        return {
            code: "collections-sent",
            data,
        };
    },
    {
        maxAge: 300,
        staleMaxAge: 86400,
        swr: true,
        getKey: () => CACHE_KEYS.GET_COLLECTIONS(),
    },
);
