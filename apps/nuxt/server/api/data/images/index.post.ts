import type { User } from "nuxt-auth-utils";
import sharp from "sharp";

type SuccessCode = "image-saved";

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode> => {
        const session = await getUserSession(event);

        if (!session || (session.user as User | undefined)?.role !== "admin")
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });

        const form = await readMultipartFormData(event);

        if (!form)
            throw createError({
                statusCode: 400,
                statusMessage: "no_form_data_received",
            });

        const imageFields = form.filter(
            (field) =>
                field.name === "image" &&
                field.data &&
                field.type?.startsWith("image/"),
        );

        if (!imageFields.length)
            throw createError({
                statusCode: 400,
                statusMessage: "invalid_data",
            });

        const processedImages = await Promise.all(
            imageFields.map((field) =>
                sharp(field.data)
                    .resize({
                        width: 900,
                        height: 1600,
                        fit: "inside",
                    })
                    .jpeg({ quality: 80, progressive: true })
                    .toBuffer(),
            ),
        );

        const images = await useDrizzle()
            .insert(tables.images)
            .values(processedImages.map((img) => ({ image: img })))
            .returning();

        if (!images.length)
            throw createError({
                statusCode: 500,
                statusMessage: "insert_error",
            });

        return {
            code: "image-saved",
        };
    },
);
