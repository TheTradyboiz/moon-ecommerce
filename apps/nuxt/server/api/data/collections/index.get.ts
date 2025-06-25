type SuccessCode = "collections-sent";

interface Schema {
    data: {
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
        banners: {
            image: Models.Image | undefined;
            isPrimary: boolean;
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

        const data = collections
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
                translations: collection.translations.map((translation) => ({
                    name: translation.name,
                    description: translation.description,
                    locale: translation.locale,
                })),
                banners: collection.banners.map((banner) => ({
                    image: banner.image,
                    isPrimary: banner.isPrimary,
                })),
            }))
            .map((collection) => ({
                ...collection,
                banners: collection.banners.map((banner) => {
                    if (!banner.image)
                        return { image: undefined, isPrimary: false };

                    const processedImage = processImage(banner.image);

                    return {
                        ...banner,
                        image: processedImage,
                    };
                }),
            }));

        return {
            code: "collections-sent",
            data,
        };
    },
);
