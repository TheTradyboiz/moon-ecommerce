type SuccessCode = "collections-sent";

interface Schema {
    data: {
        mainImage:
            | {
                  image: {
                      id: number;
                      createdAt: Date;
                      image: Branded.Base64;
                  };
                  isPrimary: boolean;
              }
            | undefined;
        images: {
            image: {
                id: number;
                createdAt: Date;
                image: Branded.Base64;
            };
            isPrimary: boolean;
        }[];
        banners: {
            image: {
                id: number;
                createdAt: Date;
                image: Branded.Base64;
            };
            isPrimary: boolean;
        }[];
        id: number;
        status: "active" | "inactive" | "soon";
        createdAt: Date;
        activeUntil: Date | null;
        productCount: number;
        translations: {
            name: string;
            description: string | null;
            locale: string;
        }[];
    }[];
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

        const data = await Promise.all(
            collections
                .map((collection) => ({
                    ...collection,
                    banners: collection.banners.map((banner) => {
                        const image = images.find(
                            (img) => img.id === banner.imageId,
                        );

                        return {
                            ...banner,
                            image,
                        };
                    }),
                }))
                .map((collection) => ({
                    id: collection.id,
                    status: collection.status,
                    createdAt: collection.createdAt,
                    activeUntil: collection.activeUntil,
                    productCount: collection.products.length,
                    translations: collection.translations.map(
                        (translation) => ({
                            name: translation.name,
                            description: translation.description,
                            locale: translation.locale,
                        }),
                    ),
                    banners: collection.banners.map((banner) => ({
                        image: banner.image,
                        isPrimary: banner.isPrimary,
                    })),
                }))
                .map(async (collection) => {
                    const processedBanners: {
                        image: Models.Image | undefined;
                        isPrimary: boolean;
                    }[] = await Promise.all(
                        collection.banners.map(async (banner) => {
                            if (!banner.image)
                                return { image: undefined, isPrimary: false };

                            const processedImage = await processImage(
                                banner.image,
                                "hero",
                            );

                            return { ...banner, image: processedImage };
                        }),
                    );

                    return { ...collection, banners: processedBanners };
                })
                .map(async (promise) => {
                    const collection = await promise;

                    const filteredBanners = collection.banners.filter(
                        (
                            banner,
                        ): banner is typeof banner & {
                            image: NonNullable<typeof banner.image>;
                        } => banner.image !== undefined,
                    );

                    return {
                        ...collection,
                        banners: filteredBanners,
                    };
                })
                .map(async (promise) => {
                    const collection = await promise;

                    return {
                        ...collection,
                        mainImage: collection.banners.find(
                            (banner) => banner.isPrimary,
                        ),
                        images: collection.banners.filter(
                            (banner) => !banner.isPrimary,
                        ),
                    };
                }),
        );

        return {
            code: "collections-sent",
            data,
        };
    },
);
