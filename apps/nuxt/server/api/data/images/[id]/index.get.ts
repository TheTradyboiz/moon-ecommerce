import { z } from "zod";

type SuccessCode = "image-sent";

interface Schema {
    data: Models.Image.Base;
}

const Parameters = z.object({
    id: z.coerce.number(),
});

export default defineWrappedCachedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const { id } = Parameters.parse(getRouterParams(event));

        const [image] = await useDrizzle()
            .select()
            .from(tables.images)
            .where(eq(tables.images.id, id))
            .limit(1);

        if (!image)
            throw createError({
                statusCode: 404,
                statusMessage: "object_not_found",
            });

        const proccessedImage = await processImage(image, "normal");

        return {
            code: "image-sent",
            data: proccessedImage,
        };
    },
);
