// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "stats-sent";

// interface Schema {
//     data: {
//         totalCollections: number;
//         activeCollections: number;
//         totalProductsCount: number;
//     };
// }

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode, Schema> => {
//         const session = await Users.getSession(event);
//         const user = await Users.get({ id: (session.user as User).id });

//         if (!Users.hasPermission(user, "view", "collections"))
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         const collections = await useDrizzle()
//             .select()
//             .from(tables.collections);

//         const collectionsProducts = await useDrizzle()
//             .select()
//             .from(tables.collectionsProducts)
//             .where(
//                 inArray(
//                     tables.collectionsProducts.collectionId,
//                     collections.map((collection) => collection.id),
//                 ),
//             );

//         const [productsCount] = await useDrizzle()
//             .select({ count: count() })
//             .from(tables.products)
//             .where(
//                 inArray(
//                     tables.products.id,
//                     collectionsProducts.map(
//                         (collectionProduct) => collectionProduct.productId,
//                     ),
//                 ),
//             );

//         return {
//             code: "stats-sent",
//             data: {
//                 totalCollections: collections.length,
//                 activeCollections: collections.filter(
//                     (collection) => collection.status === "active",
//                 ).length,
//                 totalProductsCount: productsCount.count,
//             },
//         };
//     },
// );
