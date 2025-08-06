// import type { User } from "nuxt-auth-utils";
// import { z } from "zod";

// type SuccessCode = "image-deleted";

// const QuerySchema = z.object({
//     id: z.coerce.number(),
// });

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode> => {
//         const session = await Users.getSession(event);

//         const user = await Users.get({ id: (session.user as User).id });

//         if (!Users.hasPermission(user, "delete", "images"))
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         const query = getQuery(event);
//         const { id } = QuerySchema.parse(query);

//         const [existingImage] = await Images.getById({ id });

//         if (!existingImage)
//             throw createError({
//                 statusCode: 404,
//                 statusMessage: "object_not_found",
//             });

//         const usageChecks = await Promise.all([
//             useDrizzle()
//                 .select({ count: count() })
//                 .from(tables.collectionsBanners)
//                 .where(eq(tables.collectionsBanners.imageId, id)),

//             useDrizzle()
//                 .select({ count: count() })
//                 .from(tables.productImages)
//                 .where(eq(tables.productImages.imageId, id)),
//         ]);

//         const totalUsages = usageChecks.reduce(
//             (sum, result) => sum + result[0].count,
//             0,
//         );

//         if (totalUsages > 0)
//             throw createError({
//                 statusCode: 409,
//                 statusMessage: "image_in_use",
//                 data: {
//                     usages: totalUsages,
//                 },
//             });

//         await useDrizzle()
//             .delete(tables.images)
//             .where(eq(tables.images.id, id));

//         // TODO: refactor

//         await CACHE.Invalidate(
//             "images",
//             "functions",
//             CACHE_KEYS.GET_IMAGE_ID(existingImage.id.toString(), "normal"),
//         );

//         await CACHE.Invalidate(
//             "images",
//             "functions",
//             CACHE_KEYS.GET_IMAGE_ID(existingImage.id.toString(), "card"),
//         );

//         await CACHE.Invalidate(
//             "images",
//             "functions",
//             CACHE_KEYS.GET_IMAGE_ID(existingImage.id.toString(), "full"),
//         );

//         await CACHE.Invalidate(
//             "images",
//             "functions",
//             CACHE_KEYS.GET_IMAGE_ID(existingImage.id.toString(), "hero"),
//         );

//         await CACHE.Invalidate(
//             "images",
//             "functions",
//             CACHE_KEYS.GET_IMAGE_ID(existingImage.id.toString(), "thumbnail"),
//         );

//         return {
//             code: "image-deleted",
//         };
//     },
// );
