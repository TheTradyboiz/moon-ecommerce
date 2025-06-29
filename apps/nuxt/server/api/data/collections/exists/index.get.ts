import { z } from "zod";

type SuccessCode = "collection-exist";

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

        const [collection] = await useDrizzle()
            .select()
            .from(tables.collections)
            .where(eq(tables.collections.id, id))
            .limit(1);

        if (!collection)
            throw createError({
                statusCode: 404,
                statusMessage: "object_not_found",
            });

        return {
            code: "collection-exist",
            exists: true,
        };
    },
);
