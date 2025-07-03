import { z } from "zod";
import { pipe } from "effect";

type SuccesscCode = "products-sent";

interface Schema {
    data: {
        mainImage:
            | {
                  id: number;
                  createdAt: Date;
                  image: Branded.Base64;
              }
            | undefined;
        imageCount: number;
        id: number;
        status: "active" | "soon" | "in-stock" | "out-stock";
        createdAt: Date;
        translations: {
            name: string;
            description: string | null;
            specs: unknown;
            locale: string;
        }[];
        fullPrice: string;
        discount: string;
        currency: string;
        quantityInInventory: number;
        categories: {
            translations: {
                name: string;
                description: string | null;
                locale: string;
            }[];
            id: number;
            createdAt: Date;
        }[];
        rating: {
            average: number;
            count: number;
        };
    }[];
    meta: {
        totalPages: number;
        total: number;
        page: number;
        pageSize: number;
    };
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
                categories: { columns: { categoryId: true } },
                ratings: { columns: { value: true } },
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

        const categoryIds = Array.from(
            new Set(
                products.flatMap((product) =>
                    product.categories.map((category) => category.categoryId),
                ),
            ),
        );

        const [[totalResult], images, categories] = await Promise.all([
            useDrizzle()
                .select({ count: count() })
                .from(tables.collectionsProducts)
                .where(eq(tables.collectionsProducts.collectionId, id)),

            useDrizzle()
                .select()
                .from(tables.images)
                .where(inArray(tables.images.id, imageIds)),

            useDrizzle().query.categories.findMany({
                with: {
                    translations: true,
                },
                where: inArray(tables.categories.id, categoryIds),
            }),
        ]);

        const imagesMap = new Map(images.map((img) => [img.id, img]));
        const categoriesMap = new Map(
            categories.map((category) => [category.id, category]),
        );

        const data = await Promise.all(
            products.map(async (product) => {
                const processedImages = product.images
                    .map((img) => {
                        const image = imagesMap.get(img.imageId);
                        return image ? { ...img, image } : null;
                    })
                    .filter(
                        (img): img is NonNullable<typeof img> => img !== null,
                    );

                const processedCategories = product.categories
                    .map((category) => categoriesMap.get(category.categoryId))
                    .filter(
                        (category): category is NonNullable<typeof category> =>
                            category !== undefined,
                    )
                    .map((category) => ({
                        ...category,
                        translations: category.translations.map(
                            (translation) => ({
                                name: translation.name,
                                description: translation.description,
                                locale: translation.locale,
                            }),
                        ),
                    }));

                const primaryImage =
                    processedImages.find((image) => image.isPrimary) ||
                    processedImages.sort(
                        (a, b) =>
                            new Date(b.image.createdAt).getTime() -
                            new Date(a.image.createdAt).getTime(),
                    )[0];

                return {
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
                    categories: processedCategories,
                    mainImage: primaryImage
                        ? await processImage(primaryImage.image, "card")
                        : undefined,
                    imageCount: processedImages.length,
                    rating: {
                        average: calculateAverage(
                            product.ratings.map((rating) => rating.value),
                            1,
                            0,
                        ),
                        count: product.ratings.length,
                    },
                };
            }),
        );

        return {
            code: "products-sent",
            meta: {
                page,
                pageSize,
                total: totalResult.count,
                totalPages: Math.ceil(totalResult.count / pageSize),
            },
            data,
        };
    },
);
