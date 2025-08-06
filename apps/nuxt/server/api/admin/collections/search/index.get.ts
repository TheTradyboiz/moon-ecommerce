// import { z } from "zod";
// import { pipe } from "effect";

// type SuccessCode = "collections-sent";

// interface Schema {
//     data: Prettify<Models.Collection.Base & { productCount: number }>[];
// }

// const QuerySchema = z.object({
//     searchValue: z.string(),
//     locale: z.string(),
// });

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode, Schema> => {
//         const session = await Users.getSession(event);
//         const user = await Users.get({ id: (session.user as User).id });

//         if (!Users.hasPermission(user, "view", "collections"))
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         const { searchValue, locale } = QuerySchema.parse(getQuery(event));

//         const maybeId = isNaN(Number(searchValue)) ? -1 : Number(searchValue);

//         const collections = pipe(
//             await useDrizzle().query.collections.findMany({
//                 with: {
//                     translations: true,
//                     ratings: { columns: { value: true } },
//                     products: true,
//                 },
//             }),
//             (items) =>
//                 items
//                     .map<ArrayType<Schema["data"]> | undefined>(
//                         (collection) => {
//                             if (!searchValue)
//                                 return {
//                                     id: collection.id,
//                                     activeUntil: collection.activeUntil,
//                                     createdAt: collection.createdAt,
//                                     updatedAt: collection.updatedAt,
//                                     productCount: collection.products.length,
//                                     status: collection.status,
//                                     translations: collection.translations,
//                                     ratings: {
//                                         average: calculateAverage(
//                                             collection.ratings.map(
//                                                 (rating) => rating.value,
//                                             ),
//                                             1,
//                                             0,
//                                         ),
//                                         count: collection.ratings.length,
//                                     },
//                                 };

//                             const match = collection.translations.find(
//                                 (t) =>
//                                     (t.name
//                                         .toLowerCase()
//                                         .includes(searchValue.toLowerCase()) ||
//                                         t.description
//                                             ?.toLowerCase()
//                                             .includes(
//                                                 searchValue.toLowerCase(),
//                                             ) ||
//                                         t.longDescription
//                                             ?.toLowerCase()
//                                             .includes(
//                                                 searchValue.toLowerCase(),
//                                             )) &&
//                                     t.locale === locale,
//                             );

//                             if (!match && collection.id !== maybeId)
//                                 return undefined;

//                             return {
//                                 id: collection.id,
//                                 activeUntil: collection.activeUntil,
//                                 createdAt: collection.createdAt,
//                                 updatedAt: collection.updatedAt,
//                                 productCount: collection.products.length,
//                                 status: collection.status,
//                                 translations: collection.translations,
//                                 ratings: {
//                                     average: calculateAverage(
//                                         collection.ratings.map(
//                                             (rating) => rating.value,
//                                         ),
//                                         1,
//                                         0,
//                                     ),
//                                     count: collection.ratings.length,
//                                 },
//                             };
//                         },
//                     )
//                     .filter((item) => item !== undefined),
//         );

//         return {
//             code: "collections-sent",
//             data: collections,
//         };
//     },
// );
