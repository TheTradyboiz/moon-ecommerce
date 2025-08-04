import { z } from "zod";

type SuccessCode = "images-sent";

interface Schema {
    meta: Models.PaginationMeta;
    data: Models.Image.Base[];
}

const QuerySchema = z.object({
    page: z.coerce.number().default(1),
    pageSize: z.coerce.number().optional().default(10),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const query = getQuery(event);
        const { page, pageSize } = QuerySchema.parse(query);

        console.log(getQuery(event));

        const [[totalResult], images] = await Promise.all([
            Images.getCount(),
            useDrizzle()
                .select()
                .from(tables.images)
                .limit(pageSize)
                .offset((page - 1) * pageSize),
        ]);

        const processedImages = await Promise.all(
            images.map(async (image) => processImage(image)),
        );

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
