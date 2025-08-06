// import { pipe } from "effect";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "products-sent";

// interface Schema {
//     data: Prettify<
//         Models.Product.Base & {
//             mainImage: Models.Image.Base;
//             quantity: number;
//         }
//     >[];
// }

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode, Schema> => {
//         const session = await getUserSession(event);

//         if (!session || !(session.user as User | undefined))
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         const shoppingBag = await ShoppingBag.getOrCreate({
//             userId: (session.user as User).id,
//         });

//         const productIds = await useDrizzle()
//             .select({
//                 productId: tables.shoppingBagProducts.productId,
//                 quantity: tables.shoppingBagProducts.quantity,
//             })
//             .from(tables.shoppingBagProducts)
//             .where(
//                 eq(tables.shoppingBagProducts.shoppingBagId, shoppingBag.id),
//             );

//         const products = await useDrizzle().query.products.findMany({
//             with: {
//                 translations: true,
//                 categories: { columns: { categoryId: true } },
//                 ratings: { columns: { value: true } },
//                 images: true,
//             },
//             where: inArray(
//                 tables.products.id,
//                 productIds.map((value) => value.productId),
//             ),
//         });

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

//         const [images, categories] = await Promise.all([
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

//         const quantityMap = new Map(
//             productIds.map((item) => [item.productId, item.quantity]),
//         );

//         const data = await Promise.all(
//             products.map(
//                 async (product): Promise<ArrayType<Schema["data"]>> => {
//                     const primaryImage = await pipe(
//                         product.images.find((image) => image.isPrimary),
//                         (banner) => {
//                             if (!banner)
//                                 return Images.toSorted(
//                                     ...product.images
//                                         .map((item) =>
//                                             imagesMap.get(item.imageId),
//                                         )
//                                         .filter((v) => v !== undefined),
//                                 )[0];

//                             const image = imagesMap.get(banner.imageId);

//                             if (!image)
//                                 return Images.toSorted(
//                                     ...product.images
//                                         .map((item) =>
//                                             imagesMap.get(item.imageId),
//                                         )
//                                         .filter((v) => v !== undefined),
//                                 )[0];

//                             return image;
//                         },
//                         async (image) => await processImage(image, "full"),
//                     );

//                     const processedCategories = pipe(
//                         product.categories
//                             .map(({ categoryId }) =>
//                                 categoriesMap.get(categoryId),
//                             )
//                             .filter((v) => v !== undefined),
//                         (categories): Models.Category.Base[] => {
//                             return categories.map((category) => ({
//                                 ...category,
//                                 translations:
//                                     category.translations.map<Models.Category.Translation>(
//                                         (translation) => ({
//                                             name: translation.name,
//                                             description:
//                                                 translation.description,
//                                             locale: translation.locale,
//                                         }),
//                                     ),
//                             }));
//                         },
//                     );

//                     return {
//                         id: product.id,
//                         createdAt: product.createdAt,
//                         updatedAt: product.updatedAt,
//                         currency: product.currency,
//                         discount: product.discount,
//                         fullPrice: product.fullPrice,
//                         categories: processedCategories,
//                         quantityInInventory: product.quantityInInventory,
//                         reservedQuantity: product.reservedQuantity,
//                         status: product.status,
//                         sku: product.sku,
//                         mainImage: primaryImage,
//                         ratings: {
//                             average: calculateAverage(
//                                 product.ratings.map((value) => value.value),
//                                 1,
//                                 0,
//                             ),
//                             count: product.ratings.length,
//                         },
//                         translations: Products.Translations.toSpecs(
//                             product.translations,
//                         ),
//                         quantity: quantityMap.get(product.id) || 0,
//                     };
//                 },
//             ),
//         );

//         return {
//             code: "products-sent",
//             data,
//         };
//     },
// );
