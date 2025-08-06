// import { z } from "zod";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "collection-updated";

// const Translation = z.object({
//     name: z.string(),
//     locale: z.string(),
//     description: z.string().nullable(),
//     longDescription: z.string().nullable(),
// });

// const BodySchema = z.object({
//     id: z.coerce.number(),
//     translations: z.array(Translation),
//     status: z.enum(tables.collectionStatus.enumValues),
//     activeUntil: z
//         .string()
//         .nullable()
//         .transform((value) => {
//             if (!value) return null;
//             return new Date(value);
//         }),
//     images: z.array(z.coerce.number()),
//     mainImage: z.coerce.number().optional(),
// });

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode> => {
//         const session = await Users.getSession(event);
//         const user = await Users.get({ id: (session.user as User).id });

//         if (!Users.hasPermission(user, "update", "collections"))
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         const body = await readValidatedBody(event, BodySchema.parse);

//         const collection = await useDrizzle().query.collections.findFirst({
//             with: {
//                 banners: true,
//                 translations: true,
//             },
//             where: eq(tables.collections.id, body.id),
//         });

//         if (!collection)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "object_not_found",
//             });

//         await useDrizzle().transaction(async (tx) => {
//             const translations = collection.translations
//                 .map<Models.Collection.Translation.Insert | undefined>(
//                     (translation) => {
//                         const matchTranslation = body.translations.find(
//                             (t) => t.locale === translation.locale,
//                         );

//                         if (!matchTranslation) return;

//                         return {
//                             ...translation,
//                             ...matchTranslation,
//                             id: translation.id,
//                             collectionId: body.id,
//                         };
//                     },
//                 )
//                 .filter((translation) => translation !== undefined);

//             await tx
//                 .update(tables.collections)
//                 .set({
//                     status: body.status,
//                     activeUntil: body.activeUntil,
//                 })
//                 .where(eq(tables.collections.id, body.id));

//             await Promise.all(
//                 translations.map((translation) =>
//                     tx
//                         .update(tables.collectionsTranslations)
//                         .set({
//                             name: translation.name,
//                             locale: translation.locale,
//                             description: translation.description,
//                             longDescription: translation.longDescription,
//                         })
//                         .where(
//                             and(
//                                 eq(
//                                     tables.collectionsTranslations.id,
//                                     translation.id,
//                                 ),
//                                 eq(
//                                     tables.collectionsTranslations.collectionId,
//                                     translation.collectionId,
//                                 ),
//                             ),
//                         ),
//                 ),
//             );

//             await tx
//                 .delete(tables.collectionsBanners)
//                 .where(eq(tables.collectionsBanners.collectionId, body.id));

//             if (body.mainImage) {
//                 const [mainImage] = await tx
//                     .select()
//                     .from(tables.images)
//                     .where(eq(tables.images.id, body.mainImage))
//                     .limit(1);

//                 if (mainImage)
//                     await tx.insert(tables.collectionsBanners).values({
//                         imageId: mainImage.id,
//                         collectionId: body.id,
//                         isPrimary: true,
//                     });
//             }

//             if (body.images.length > 0)
//                 await tx.insert(tables.collectionsBanners).values(
//                     body.images.map((image) => ({
//                         imageId: image,
//                         collectionId: body.id,
//                         isPrimary: false,
//                     })),
//                 );
//         });

//         if (body.mainImage) Images.Cache.Invalidate(body.mainImage.toString());

//         await Promise.all([
//             CACHE.Invalidate("cache", "handlers", CACHE_KEYS.GET_COLLECTIONS()),
//             CACHE.Invalidate(
//                 "cache",
//                 "handlers",
//                 CACHE_KEYS.GET_COLLECTIONS_ID(body.id.toString()),
//             ),
//             ...body.images.map((imageId) =>
//                 Images.Cache.Invalidate(imageId.toString()),
//             ),
//         ]);

//         return {
//             code: "collection-updated",
//         };
//     },
// );
