// import { z } from "zod";
// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "address-added";

// const Schema = z.object({
//     firstName: z.string().min(1),
//     lastName: z.string().min(1),
//     phone: z
//         .string()
//         .min(1)
//         .refine((value) =>
//             CONSTANTS.VALIDATION.PHONE_WITH_COUNTRY_CODE_REGEX.test(value),
//         ),
//     country: z.string().min(1),
//     state: z.string().min(1),
//     city: z.string().min(1),
//     addressLine: z.string().min(1),
//     complementaryAddressLine: z.string().optional(),
//     company: z.string().optional(),
//     postalCode: z.string().optional(),
//     isDefault: z.boolean(),
// });

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode> => {
//         const session = await Users.getSession(event);

//         const user = await Users.get({
//             id: (session.user as User).id,
//         });

//         if (!Users.hasPermission(user, "create", "user-address"))
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         const data = await readValidatedBody(event, Schema.parse);

//         const [existingDefault] = await useDrizzle()
//             .select()
//             .from(tables.userAddresses)
//             .where(
//                 and(
//                     eq(tables.userAddresses.userId, user.id),
//                     eq(tables.userAddresses.isDefault, true),
//                 ),
//             )
//             .limit(1);

//         if (data.isDefault && existingDefault) {
//             await useDrizzle()
//                 .update(tables.userAddresses)
//                 .set({ isDefault: false })
//                 .where(eq(tables.userAddresses.id, existingDefault.id));

//             await useDrizzle()
//                 .insert(tables.userAddresses)
//                 .values({ ...data, userId: user.id });

//             return {
//                 code: "address-added",
//             };
//         }

//         if (!data.isDefault && !existingDefault) {
//             await useDrizzle()
//                 .insert(tables.userAddresses)
//                 .values({ ...data, userId: user.id, isDefault: true });

//             return {
//                 code: "address-added",
//             };
//         }

//         await useDrizzle()
//             .insert(tables.userAddresses)
//             .values({
//                 ...data,
//                 userId: user.id,
//             });

//         return {
//             code: "address-added",
//         };
//     },
// );
