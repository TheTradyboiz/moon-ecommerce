// import { z } from "zod";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "order-exists";

// interface Schema {
//     exists: boolean;
// }

// const QuerySchema = z.object({
//     id: z.coerce.number(),
// });

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode, Schema> => {
//         const session = await Users.getSession(event);
//         const user = await Users.get({ id: (session.user as User).id });

//         const { id } = QuerySchema.parse(getQuery(event));

//         const [order] = await useDrizzle()
//             .select()
//             .from(tables.orders)
//             .where(eq(tables.orders.id, id))
//             .limit(1);

//         if (!order)
//             throw createError({
//                 statusCode: 404,
//                 statusMessage: "object_not_found",
//             });

//         if (!Users.hasPermission(user, "view", "orders", order))
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         return {
//             code: "order-exists",
//             exists: true,
//         };
//     },
// );
