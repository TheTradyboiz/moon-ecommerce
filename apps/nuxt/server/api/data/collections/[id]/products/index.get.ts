import { z } from "zod";
import { pipe } from "effect";

type SuccesscCode = "products-sent";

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
        id: number;
        status: "active" | "soon" | "in-stock" | "out-stock";
        createdAt: Date;
        fullPrice: string;
        discount: string;
        currency: string;
        quantityInInventory: number;
        translations: {
            name: string;
            description: string | null;
            specs: unknown;
            locale: string;
        }[];
    }[];
}

const Parameters = z.object({
    id: z.coerce.number(),
});

const QuerySchema = z.object({
    page: z.coerce.number().default(1),
    pageSize: z.coerce.number().optional().default(10),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccesscCode, Schema> => {
        const params = getRouterParams(event);
        const query = getQuery(event);

        const { id } = Parameters.parse(params);
        const { page, pageSize } = QuerySchema.parse(query);

        const [collection] = await useDrizzle()
            .select()
            .from(tables.collections)
            .where(eq(tables.collections.id, id))
            .limit(1);

        if (!collection)
            throw createError({
                statusCode: 400,
                statusMessage: "object_not_found",
            });

        const productIds = pipe(
            await useDrizzle()
                .select({ productId: tables.collectionsProducts.productId })
                .from(tables.collectionsProducts)
                .where(eq(tables.collectionsProducts.collectionId, id))
                .orderBy(asc(tables.collectionsProducts.productId))
                .limit(pageSize)
                .offset((page - 1) * pageSize),
            (ids) =>
                Array.from(new Set(ids.flatMap(({ productId }) => productId))),
        );

        const products = await useDrizzle().query.products.findMany({
            with: {
                translations: true,
                images: true,
            },
            where: inArray(tables.products.id, productIds),
        });

        const imageIds = Array.from(
            new Set(
                products.flatMap((product) =>
                    product.images.map((image) => image.imageId),
                ),
            ),
        );

        const images = await useDrizzle()
            .select()
            .from(tables.images)
            .where(inArray(tables.images.id, imageIds));

        const data = products
            .map((product) => ({
                ...product,
                images: product.images.map((_image) => {
                    const image = images.find(
                        (img) => img.id === _image.imageId,
                    );

                    return {
                        ..._image,
                        image,
                    };
                }),
            }))
            .map((product) => ({
                id: product.id,
                status: product.status,
                createdAt: product.createdAt,
                fullPrice: product.fullPrice,
                discount: product.discount,
                currency: product.currency,
                quantityInInventory: product.quantityInInventory,
                translations: product.translations.map((translation) => ({
                    name: translation.name,
                    description: translation.description,
                    specs: translation.specs,
                    locale: translation.locale,
                })),
                images: product.images.map((image) => ({
                    image: image.image,
                    isPrimary: image.isPrimary,
                })),
            }))
            .map((product) => ({
                ...product,
                images: product.images.map((image) => {
                    if (!image.image)
                        return { image: undefined, isPrimary: false };

                    const processedImage = processImage(image.image);

                    return {
                        ...image,
                        image: processedImage,
                    };
                }),
            }))
            .map((product) => ({
                ...product,
                images: product.images.filter(
                    (image) => image.image !== undefined,
                ),
            }))
            .map((product) => ({
                ...product,
                mainImage: product.images.find((image) => image.isPrimary),
                images: product.images.filter((image) => !image.isPrimary),
            }));

        return {
            code: "products-sent",
            data,
        };
    },
);
