import { z } from "zod";

type SuccessCode = "collection-sent";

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
        mainImage: { image: Models.Image; isPrimary: boolean } | undefined;
        images: { image: Models.Image; isPrimary: boolean }[];
        rating: {
            average: number;
            count: number;
        };
    };
}

const Parameters = z.object({
    id: z.coerce.number(),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const params = getRouterParams(event);

        const { id } = Parameters.parse(params);

        const rawCollection = await useDrizzle().query.collections.findFirst({
            with: {
                translations: true,
                banners: true,
                products: { columns: { productId: true } },
                ratings: { columns: { value: true } },
            },
            where: eq(tables.collections.id, id),
        });

        if (!rawCollection)
            throw createError({
                statusCode: 400,
                statusMessage: "object_not_found",
            });

        const imagesIds = Array.from(
            new Set(rawCollection.banners.map((banner) => banner.imageId)),
        );

        const images = await useDrizzle()
            .select()
            .from(tables.images)
            .where(inArray(tables.images.id, imagesIds));

        const imagesMap = new Map(images.map((image) => [image.id, image]));

        const processedBanners = await Promise.all(
            rawCollection.banners.map(async (banner) => {
                const image = imagesMap.get(banner.imageId);
                if (!image) return null;

                const processedImage = await processImage(image, "hero");
                return {
                    image: processedImage,
                    isPrimary: banner.isPrimary,
                };
            }),
        );

        const validBanners = processedBanners.filter(
            (banner): banner is NonNullable<typeof banner> => banner !== null,
        );

        return {
            code: "collection-sent",
            data: {
                id: rawCollection.id,
                status: rawCollection.status,
                createdAt: rawCollection.createdAt,
                activeUntil: rawCollection.activeUntil,
                productCount: rawCollection.products.length,
                translations: rawCollection.translations.map((translation) => ({
                    name: translation.name,
                    description: translation.description,
                    locale: translation.locale,
                })),
                mainImage: validBanners.find((banner) => banner.isPrimary),
                images: validBanners
                    .filter((banner) => !banner.isPrimary)
                    .sort(
                        (a, b) =>
                            new Date(b.image.createdAt).getTime() -
                            new Date(a.image.createdAt).getTime(),
                    ),
                rating: {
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
);
