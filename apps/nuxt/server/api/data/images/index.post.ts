// import type { User } from "nuxt-auth-utils";
// import sharp from "sharp";

// type SuccessCode = "image-saved";

// export default defineWrappedResponseHandler(
//     async (event): ServerResponse.Async<SuccessCode> => {
//         const session = await Users.getSession(event);

//         const user = await Users.get({ id: (session.user as User).id });

//         const form = await readMultipartFormData(event);

//         if (!Users.hasPermission(user, "create", "images"))
//             throw createError({
//                 statusCode: 401,
//                 statusMessage: "unauthorized",
//             });

//         if (!form)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "no_form_data_received",
//             });

//         const imageFields = form.filter(
//             (field) =>
//                 field.name === "image" &&
//                 field.data &&
//                 field.type?.startsWith("image/"),
//         );

//         if (!imageFields.length)
//             throw createError({
//                 statusCode: 400,
//                 statusMessage: "invalid_data",
//             });

//         const imageBuffers = await Promise.all(
//             imageFields.map((field) =>
//                 sharp(field.data)
//                     .resize({
//                         width: 900,
//                         height: 1600,
//                         fit: "inside",
//                     })
//                     .jpeg({ quality: 80, progressive: true })
//                     .toBuffer(),
//             ),
//         );

//         const savedInStorage = await Promise.all(
//             imageBuffers.map((buffer) => Images.Storage.post(buffer)),
//         );

//         const inserted = await useDrizzle()
//             .insert(tables.images)
//             .values(savedInStorage.map((fileName) => ({ path: fileName })))
//             .returning();

//         if (!inserted.length)
//             throw createError({
//                 statusCode: 500,
//                 statusMessage: "insert_error",
//             });

//         return {
//             code: "image-saved",
//         };
//     },
// );
