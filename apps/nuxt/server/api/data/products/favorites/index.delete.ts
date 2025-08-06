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

//         const [productExists] = await useDrizzle()
//             .select()
//             .from(tables.products)
//             .where(eq(tables.products.id, productId))
//             .limit(1);

//         if (!productExists)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "object_not_found",
//             });

//         await useDrizzle()
//             .delete(tables.productsFavorites)
//             .where(
//                 and(
//                     eq(tables.productsFavorites.productId, productId),
//                     eq(tables.productsFavorites.userId, user.id),
//                 ),
//             );

//         return {
//             code: "product-deleted",
//         };
//     },
// );
