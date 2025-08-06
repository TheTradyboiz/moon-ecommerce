// import { z } from "zod";
// import { pipe } from "effect";
// import type { User } from "nuxt-auth-utils";

// type SuccesscCode = "products-sent";

// interface Schema {
//     data: Prettify<
//         Models.Product.Base & {
//             mainImage: Models.Image.Base;
//             imageCount: number;
//             favorite: boolean;
//         }
//     >[];
//     meta: Models.PaginationMeta;
// }

// const Parameters = z.object({
//     id: z.coerce.number(),
// });

// const QuerySchema = z.object({
//     page: z.coerce.number().default(1),
//     pageSize: z.coerce.number().optional().default(10),
// });

// export default defineWrappedCachedResponseHandler(
//     async (event): ServerResponse.Async<SuccesscCode, Schema> => {
//         const session = await Users.getSession(event, {
//             throwIfNotExists: false,
//         });

//         const user = (session.user as User | undefined)
//             ? await Users.get({ id: (session.user as User).id })
//             : null;

//         const params = getRouterParams(event);
//         const query = getQuery(event);

//         const { id } = Parameters.parse(params);
//         const { page, pageSize } = QuerySchema.parse(query);

//         const [collection] = await useDrizzle()
//             .select()
//             .from(tables.collections)
//             .where(eq(tables.collections.id, id))
//             .limit(1);

//         if (!collection)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "object_not_found",
//             });

//         const productIds = pipe(
//             await useDrizzle()
//                 .select({ productId: tables.collectionsProducts.productId })
//                 .from(tables.collectionsProducts)
//                 .where(eq(tables.collectionsProducts.collectionId, id))
//                 .orderBy(asc(tables.collectionsProducts.productId))
//                 .limit(pageSize)
//                 .offset((page - 1) * pageSize),
//             (ids) =>
//                 Array.from(new Set(ids.flatMap(({ productId }) => productId))),
//         );

//         const products = await useDrizzle().query.products.findMany({
//             with: {
//                 translations: true,
//                 images: true,
//                 categories: { columns: { categoryId: true } },
//                 ratings: { columns: { value: true } },
//             },
//             where: inArray(tables.products.id, productIds),
//         });

//         const favoriteProductsId = user
//             ? await useDrizzle()
//                   .select({ productId: tables.productsFavorites.productId })
//                   .from(tables.productsFavorites)
//                   .where(eq(tables.productsFavorites.userId, user.id))
//                   .then(
//                       (favorites) =>
//                           new Map(
//                               favorites.map((favorite) => [
//                                   favorite.productId,
//                                   true,
//                               ]),
//                           ),
//                   )
//             : new Map<Models.Product.Base["id"], boolean>();

//         const imageIds = Array.from(
//             new Set(
//                 products.flatMap((product) =>
//                     product.images.map((image) => image.imageId),
//                 ),
//             ),
//         );

//         const categoryIds = Array.from(
//             new Set(
//                 products.flatMap((product) =>
//                     product.categories.map((category) => category.categoryId),
//                 ),
//             ),
//         );

//         const [[totalResult], images, categories] = await Promise.all([
//             useDrizzle()
//                 .select({ count: count() })
//                 .from(tables.collectionsProducts)
//                 .where(eq(tables.collectionsProducts.collectionId, id)),

//             useDrizzle()
//                 .select()
//                 .from(tables.images)
//                 .where(inArray(tables.images.id, imageIds)),

//             useDrizzle().query.categories.findMany({
//                 with: {
//                     translations: true,
//                 },
//                 where: inArray(tables.categories.id, categoryIds),
//             }),
//         ]);

//         const imagesMap = Images.toMap(images);
//         const categoriesMap = new Map(
//             categories.map((category) => [category.id, category]),
//         );

//         const data = await Promise.all(
//             products.map(async (product) => {
//                 const mainImage = await processImage(
//                     Images.getMainImage(product.images, imagesMap),
//                     "hero",
//                 );

//                 const processedCategories = pipe(
//                     product.categories
//                         .map(({ categoryId }) => categoriesMap.get(categoryId))
//                         .filter((v) => v !== undefined),
//                     (categories): Models.Category.Base[] => {
//                         return categories.map((category) => ({
//                             ...category,
//                             translations:
//                                 category.translations.map<Models.Category.Translation>(
//                                     (translation) => ({
//                                         name: translation.name,
//                                         description: translation.description,
//                                         locale: translation.locale,
//                                     }),
//                                 ),
//                         }));
//                     },
//                 );

//                 return {
//                     id: product.id,
//                     status: product.status,
//                     sku: product.sku,
//                     createdAt: product.createdAt,
//                     updatedAt: product.updatedAt,
//                     fullPrice: product.fullPrice,
//                     discount: product.discount,
//                     currency: product.currency,
//                     favorite: favoriteProductsId.get(product.id) || false,
//                     quantityInInventory: product.quantityInInventory,
//                     translations: Products.Translations.toSpecs(
//                         product.translations,
//                     ),
//                     categories: processedCategories,
//                     imageCount: product.images.length,
//                     ratings: {
//                         average: calculateAverage(
//                             product.ratings.map((rating) => rating.value),
//                             1,
//                             0,
//                         ),
//                         count: product.ratings.length,
//                     },
//                     reservedQuantity: product.reservedQuantity,
//                     mainImage: mainImage!,
//                 } satisfies ArrayType<Schema["data"]>;
//             }),
//         );

//         return {
//             code: "products-sent",
//             meta: {
//                 page,
//                 pageSize,
//                 total: totalResult.count,
//                 totalPages: Math.ceil(totalResult.count / pageSize),
//             },
//             data,
//         };
//     },
//     {
//         maxAge: 300,
//         staleMaxAge: 86400,
//         swr: true,
//         getKey(event) {
//             const { id } = getRouterParams(event);
//             const { page, pageSize } = getQuery(event);

//             return CACHE_KEYS.GET_COLLECTIONS_ID_PRODUCTS(
//                 id,
//                 page?.toString() || "",
//                 pageSize?.toString() || "",
//             );
//         },
//     },
// );
