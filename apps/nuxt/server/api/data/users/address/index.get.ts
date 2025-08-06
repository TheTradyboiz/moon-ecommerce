// import type { User } from "nuxt-auth-utils";

// type SuccessCode = "address-sent";

// interface Schema {
//     data: Models.User.Address.Select[];
// }

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode, Schema> => {
//         const session = await Users.getSession(event);

//         const user = await Users.get({ id: (session.user as User).id });

//         const data = await useDrizzle()
//             .select()
//             .from(tables.userAddresses)
//             .where(eq(tables.userAddresses.userId, user.id));

//         if (!data || data.length === 0)
//             return {
//                 code: "address-sent",
//                 data: [],
//             };

//         const filteredData = Users.filterByPermission(
//             user,
//             "view",
//             "user-address",
//             data,
//         );

//         return {
//             code: "address-sent",
//             data: filteredData,
//         };
//     },
// );
