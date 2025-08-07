import { z } from "zod";

type SuccessCode = "product-exist";

interface Schema {
    exists: boolean;
}

const QuerySchema = z.object({
    id: z.coerce.number(),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode, Schema> => {
        const query = getQuery(event);
        const { id } = QuerySchema.parse(query);

        const [product] = await Products.exists({ id });

        if (!product) {
            throw createError({
                statusCode: 404,
                statusMessage: "object_not_found",
            });
        }

        return {
            code: "product-exist",
            exists: true,
        };
    },
);
