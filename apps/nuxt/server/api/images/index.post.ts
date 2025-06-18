import sharp from "sharp";

type SuccessCode = "image-saved";

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode> => {
        const session = await getUserSession(event);

        if (!session)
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

        const imageField = form.find((field) => field.name === "image");

        if (!imageField || !imageField.data)
            throw createError({
                statusCode: 400,
                statusMessage: "invalid_data",
            });

        if (!imageField.type?.startsWith("image/"))
            throw createError({
                statusCode: 400,
                statusMessage: "invalid_data",
            });

        const processedImage = await sharp(imageField.data)
            .resize({ width: 900, height: 1600, fit: "inside" })
            .jpeg({ quality: 80 })
            .toBuffer();

        const [image] = await useDrizzle()
            .insert(tables.images)
            .values({
                image: processedImage,
            })
            .returning();

        if (!image)
            throw createError({
                statusCode: 500,
                statusMessage: "insert_error",
            });

        return {
            code: "image-saved",
        };
    },
);
