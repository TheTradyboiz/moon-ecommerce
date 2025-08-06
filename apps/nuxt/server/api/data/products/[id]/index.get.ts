// import { pipe } from "effect";
// import { z } from "zod";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "product-sent";

// interface Schema {
//     data: Prettify<
//         Models.Product.Base & {
//             mainImage: Models.Image.Base;
//             images: Models.Image.Base[];
//             favorite: boolean;
//         }
//     >;
// }

// const Parameters = z.object({
//     id: z.coerce.number(),
// });

// export default defineWrappedCachedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode, Schema> => {
//         const session = await Users.getSession(event, {
//             throwIfNotExists: false,
//         });

//         const user = (session.user as User | undefined)
//             ? await Users.get({ id: (session.user as User).id })
//             : null;

//         const params = getRouterParams(event);
//         const { id } = Parameters.parse(params);

//         const product = await useDrizzle().query.products.findFirst({
//             with: {
//                 categories: {
//                     columns: { categoryId: true },
//                 },
//                 images: { columns: { imageId: true, isPrimary: true } },
//                 ratings: { columns: { value: true } },
//                 translations: true,
//             },
//             where: eq(tables.products.id, id),
//         });

//         if (!product)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "object_not_found",
//             });

//         const imagesIds = product.images.map((image) => image.imageId);
//         const categoryIds = product.categories.map(
//             (category) => category.categoryId,
//         );

//         const [images, categories] = await Promise.all([
//             useDrizzle()
//                 .select()
//                 .from(tables.images)
//                 .where(inArray(tables.images.id, imagesIds)),

//             useDrizzle().query.categories.findMany({
//                 with: {
//                     translations: true,
//                 },
//                 where: inArray(tables.categories.id, categoryIds),
//             }),
//         ]);

//         const markedFavorite = user
//             ? await useDrizzle()
//                   .select({ productId: tables.productsFavorites.productId })
//                   .from(tables.productsFavorites)
//                   .where(
//                       and(
//                           eq(tables.productsFavorites.productId, product.id),
//                           eq(tables.productsFavorites.userId, user.id),
//                       ),
//                   )
//                   .limit(1)
//             : false;

//         const processedImages = await Promise.all(
//             images.map(async (image) => processImage(image, "hero")),
//         );

//         const processedCategories = categories.map((category) => ({
//             ...category,
//             translations: category.translations.map((translation) => ({
//                 name: translation.name,
//                 description: translation.description,
//                 locale: translation.locale,
//             })),
//         }));

//         const mainImage =
//             pipe(
//                 product.images.find((image) => image.isPrimary),
//                 (image) => {
//                     if (!image) return;

//                     const processedImage = processedImages.find(
//                         (img) => img.id === image.imageId,
//                     );

//                     if (!processedImage) return;

//                     return processedImage;
//                 },
//             ) ||
//             processedImages.sort(
//                 (a, b) =>
//                     new Date(b.createdAt).getTime() -
//                     new Date(a.createdAt).getTime(),
//             )[0];

//         return {
//             code: "product-sent",
//             data: {
//                 ...product,
//                 favorite: !!markedFavorite || false,
//                 translations: product.translations.map((translation) => ({
//                     ...translation,
//                     specs: translation.specs as Models.Product.Specs.Union[],
//                 })),
//                 ratings: {
//                     average: calculateAverage(
//                         product.ratings.map((rating) => rating.value),
//                         1,
//                         0,
//                     ),
//                     count: product.ratings.length,
//                 },
//                 mainImage,
//                 images: processedImages.filter(
//                     (image) => image.id !== mainImage.id,
//                 ),
//                 categories: processedCategories,
//             },
//         };
//     },
//     {
//         maxAge: 300,
//         staleMaxAge: 86400,
//         swr: true,
//         getKey(event) {
//             const { id } = getRouterParams(event);
//             return CACHE_KEYS.GET_PRODUCTS_ID(id);
//         },
//     },
// );
