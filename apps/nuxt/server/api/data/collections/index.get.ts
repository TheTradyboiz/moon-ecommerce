import { pipe } from "effect";

type SuccessCode = "collections-sent";

interface Schema {
    data: Prettify<
        Models.Collection.Base & {
            mainImage: Models.Image.Base;
            productCount: number;
        }
    >[];
}

export default defineWrappedResponseHandler(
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

        const imagesMap = Images.toMap(...images);

        const data = await Promise.all(
            collections.map(
                async (collection): Promise<ArrayType<Schema["data"]>> => {
                    const primaryImage = await pipe(
                        collection.banners.find((banner) => banner.isPrimary),
                        (banner) => {
                            if (!banner)
                                return Images.toSorted(
                                    ...collection.banners
                                        .map((item) =>
                                            imagesMap.get(item.imageId),
                                        )
                                        .filter((v) => v !== undefined),
                                )[0];

                            const image = imagesMap.get(banner.imageId);

                            if (!image)
                                return Images.toSorted(
                                    ...collection.banners
                                        .map((item) =>
                                            imagesMap.get(item.imageId),
                                        )
                                        .filter((v) => v !== undefined),
                                )[0];

                            return image;
                        },
                        async (image) => await processImage(image, "full"),
                    );

                    const translations =
                        collection.translations.map<Models.Collection.Translation>(
                            (translation) => ({
                                name: translation.name,
                                description: translation.description,
                                locale: translation.locale,
                            }),
                        );

                    return {
                        id: collection.id,
                        status: collection.status,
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
                        mainImage: primaryImage,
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
);
