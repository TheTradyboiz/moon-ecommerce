// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "product-count-sent";

// interface Schema {
//     data: {
//         count: number;
//     };
// }

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode, Schema> => {
//         const session = await Users.getSession(event);

//         const user = await Users.get({ id: (session.user as User).id });

//         const shoppingBag = await ShoppingBag.getOrCreate({
//             userId: user.id,
//         });

//         const [countResult] = await useDrizzle()
//             .select({ count: count() })
//             .from(tables.shoppingBagProducts)
//             .where(
//                 eq(tables.shoppingBagProducts.shoppingBagId, shoppingBag.id),
//             );

//         if (!countResult)
//             throw createError({
//                 statusCode: 500,
//                 statusMessage: "internal_server_error",
//             });

//         return {
//             code: "product-count-sent",
//             data: countResult,
//         };
//     },
// );
