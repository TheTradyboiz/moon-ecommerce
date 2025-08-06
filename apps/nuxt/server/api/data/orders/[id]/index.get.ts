// import { pipe } from "effect";
// import { object, z } from "zod";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "order-sent";

// interface Schema {
//     data: Prettify<
//         Models.Order.Select & {
//             products: Array<
//                 Omit<Models.Product.Base, "ratings"> & {
//                     mainImage: Models.Image.Base;
//                     quantity: number;
//                 }
//             >;
//             annotations: Models.Order.Annotation.Select[];
//         }
//     >;
// }

// const Parameters = z.object({
//     id: z.coerce.number(),
// });

// export default defineWrappedCachedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode, Schema> => {
//         const session = await Users.getSession(event);
//         const user = await Users.get({ id: (session.user as User).id });

//         const params = getRouterParams(event);
//         const { id } = Parameters.parse(params);

//         const [order] = await useDrizzle()
//             .select()
//             .from(tables.orders)
//             .where(
//                 and(
//                     eq(tables.orders.id, id),
//                     eq(tables.orders.userId, user.id),
//                 ),
//             )
//             .limit(1);

//         const orderAnnotations = await useDrizzle()
//             .select()
//             .from(tables.orderAnnotationsTranslations)
//             .where(eq(tables.orderAnnotationsTranslations.orderId, order.id))
//             .orderBy(desc(tables.orderAnnotationsTranslations.createdAt));

//         if (!object)
//             throw createError({
//                 statusCode: 404,
//                 statusMessage: "object_not_found",
//             });

//         if (!Users.hasPermission(user, "view", "orders", order))
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         const orderProducts = await useDrizzle()
//             .select()
//             .from(tables.ordersProducts)
//             .where(eq(tables.ordersProducts.orderId, order.id));

//         const products = await useDrizzle().query.products.findMany({
//             with: {
//                 translations: true,
//                 images: true,
//                 categories: true,
//             },
//             where: inArray(
//                 tables.products.id,
//                 orderProducts.map((orderProduct) => orderProduct.productId),
//             ),
//         });

//         const categoryIds = products.flatMap((product) =>
//             product.categories.map((category) => category.categoryId),
//         );
//         const categories = await Categories.getInArray(categoryIds);
//         const categoriesMap = Categories.toMap(categories);

//         const imageIds = Array.from(
//             new Set(
//                 products.flatMap((product) =>
//                     product.images.map((image) => image.imageId),
//                 ),
//             ),
//         );
//         const images = await Images.getInArray(imageIds);
//         const imagesMap = Images.toMap(images);

//         const parsedProducts = pipe(
//             await Promise.all(
//                 products.map(async (product) => {
//                     const orderProduct = orderProducts.find(
//                         (op) => op.productId === product.id,
//                     );

//                     if (!orderProduct) return;

//                     const mainImage = await processImage(
//                         Images.getMainImage(product.images, imagesMap),
//                         "card",
//                     );

//                     const productCategories = product.categories
//                         .map((category) =>
//                             categoriesMap.get(category.categoryId),
//                         )
//                         .filter((c) => c !== undefined);

//                     const productTranslations =
//                         product.translations.map<Models.Product.Translation.Base>(
//                             (translation) => ({
//                                 ...translation,
//                                 specs: translation.specs as Models.Product.Specs.Union[],
//                             }),
//                         );

//                     return {
//                         id: product.id,
//                         createdAt: product.createdAt,
//                         updatedAt: product.updatedAt,
//                         status: product.status,
//                         currency: product.currency,
//                         sku: product.sku,
//                         quantityInInventory: product.quantityInInventory,
//                         reservedQuantity: product.reservedQuantity,
//                         fullPrice: orderProduct.priceAtTime,
//                         discount: orderProduct.discountAtTime,
//                         mainImage,
//                         translations: productTranslations,
//                         categories: productCategories,
//                         quantity: orderProduct.quantity,
//                     } satisfies ArrayType<Schema["data"]["products"]>;
//                 }),
//             ),
//             (parsed) => parsed.filter((p) => p !== undefined),
//         );

//         return {
//             code: "order-sent",
//             data: {
//                 ...order,
//                 products: parsedProducts,
//                 annotations: orderAnnotations,
//             },
//         };
//     },
//     {
//         maxAge: 300,
//         staleMaxAge: 86400,
//         swr: true,
//         getKey(event) {
//             const { id } = getRouterParams(event);
//             return CACHE_KEYS.GET_ORDERS_ID(id);
//         },
//     },
// );
