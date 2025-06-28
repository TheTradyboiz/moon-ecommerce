/**
 * 
 * TODO
 * 
 * Are you forgetting about product-tags :D?
 */

import { z } from "zod";
import { pipe } from "effect";

type SuccessCode = "collection-sent";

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
        images:
            | {
                  image: {
                      id: number;
                      createdAt: Date;
                      image: Branded.Base64;
                  };
                  isPrimary: boolean;
              }
            | undefined;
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

        const baseCollection = pipe(
            rawCollection,
            (data) => ({
                ...data,
                banners: data.banners.map((banner) => {
                    const image = images.find(
                        (img) => img.id === banner.imageId,
                    );

                    return {
                        ...banner,
                        image,
                    };
                }),
            }),
            (data) => ({
                id: data.id,
                status: data.status,
                createdAt: data.createdAt,
                activeUntil: data.activeUntil,
                productCount: data.products.length,
                translations: data.translations.map((translation) => ({
                    name: translation.name,
                    description: translation.description,
                    locale: translation.locale,
                })),
                banners: data.banners.map((banner) => ({
                    image: banner.image,
                    isPrimary: banner.isPrimary,
                })),
            }),
        );

        const processedBanners = await Promise.all(
            baseCollection.banners.map(async (banner) => {
                if (!banner.image)
                    return { image: undefined, isPrimary: false };

                const processedImage = await processImage(banner.image);
                return { ...banner, image: processedImage };
            }),
        );

        const collection = pipe(
            {
                ...baseCollection,
                banners: processedBanners,
            },

            (data) => ({
                ...data,
                banners: data.banners.filter(
                    (banner) => banner.image !== undefined,
                ),
            }),
            (data) => ({
                ...data,
                mainImage: data.banners.find((banner) => banner.isPrimary),
                images: data.banners.find((banner) => !banner.isPrimary),
            }),
        );

        return {
            code: "collection-sent",
            data: collection,
        };
    },
);
