// import { z } from "zod";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "product-set";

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
//             .insert(tables.productsFavorites)
//             .values({
//                 productId: productExists.id,
//                 userId: user.id,
//             })
//             .onConflictDoNothing();

//         return {
//             code: "product-set",
//         };
//     },
// );
