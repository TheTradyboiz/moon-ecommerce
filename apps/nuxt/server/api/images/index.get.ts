import { z } from "zod";
import sharp from "sharp";

type SuccessCode = "images-sent";

interface Schema {
    meta: {
        totalPages: number;
        total: number;
        page: number;
        pageSize: number;
    };
    data: Models.Image[];
}

const QuerySchema = z.object({
    page: z.number().default(1),
    pageSize: z.number().optional().default(10),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const requestIP = getClientIP(event);

        if (await isRateLimited(requestIP, "images:get"))
            throw createError({
                statusCode: 429,
                statusMessage: "too_many_requests",
            });

        const query = getQuery(event);
        const { page, pageSize } = QuerySchema.parse(query);

        const [[totalResult], images] = await Promise.all([
            useDrizzle().select({ count: count() }).from(tables.images),
            useDrizzle()
                .select()
                .from(tables.images)
                .limit(pageSize)
                .offset((page - 1) * pageSize),
        ]);

        const processedImages = await Promise.all(
            images.map(async (image) => {
                const imageBuffer = await sharp(image.image)
                    .resize(800)
                    .jpeg({ quality: 80 })
                    .toBuffer();

                const base64Image = `data:image/jpeg;base64,${imageBuffer.toString(
                    "base64",
                )}`;

                return {
                    ...image,
                    image: base64Image as Branded.Base64,
                };
            }),
        );

        setHeaders(event, {
            "Content-Type": "application/json",
            "Cache-Control": "public, max-age=3600",
            "X-Content-Encoding": "base64",
        });

        return {
            code: "images-sent",
            meta: {
                page,
                pageSize,
                total: totalResult.count,
                totalPages: Math.ceil(totalResult.count / pageSize),
            },
            data: processedImages,
        };
    },
);
