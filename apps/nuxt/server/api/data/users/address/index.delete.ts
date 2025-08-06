// import { z } from "zod";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "address-deleted";

// const BodySchema = z.object({
//     id: z.coerce.number(),
// });

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode> => {
//         const session = await Users.getSession(event);

//         const user = await Users.get({ id: (session.user as User).id });

//         const { id } = await readValidatedBody(event, BodySchema.parse);

//         const [existingAddress] = await useDrizzle()
//             .select()
//             .from(tables.userAddresses)
//             .where(eq(tables.userAddresses.id, id));

//         if (!existingAddress)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "object_not_found",
//             });

//         if (
//             !Users.hasPermission(
//                 user,
//                 "delete",
//                 "user-address",
//                 existingAddress,
//             )
//         )
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         const [deleted] = await useDrizzle()
//             .delete(tables.userAddresses)
//             .where(eq(tables.userAddresses.id, existingAddress.id))
//             .returning();

//         if (!deleted)
//             throw createError({
//                 statusCode: 500,
//                 statusMessage: "delete_error",
//             });

//         return {
//             code: "address-deleted",
//         };
//     },
// );
