// import { z } from "zod";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "product-deleted";

// const BodySchema = z.object({
//     productId: z.coerce.number(),
// });

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode> => {
//         const session = await Users.getSession(event);

//         const user = await Users.get({ id: (session.user as User).id });

//         const { productId } = await readValidatedBody(event, BodySchema.parse);

//         const shoppingBag = await ShoppingBag.getOrCreate({
//             userId: user.id,
//         });

//         const [deleted] = await useDrizzle()
//             .delete(tables.shoppingBagProducts)
//             .where(
//                 and(
//                     eq(
//                         tables.shoppingBagProducts.shoppingBagId,
//                         shoppingBag.id,
//                     ),
//                     eq(tables.shoppingBagProducts.productId, productId),
//                 ),
//             )
//             .returning();

//         if (!deleted)
//             throw createError({
//                 statusCode: 500,
//                 statusMessage: "delete_error",
//             });

//         return {
//             code: "product-deleted",
//         };
//     },
// );
