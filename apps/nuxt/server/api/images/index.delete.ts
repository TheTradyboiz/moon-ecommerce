import type { User } from "nuxt-auth-utils";
import { z } from "zod";

type SuccessCode = "image-deleted";

const QuerySchema = z.object({
    id: z.coerce.number(),
});

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode> => {
        const session = await getUserSession(event);

        if (!session || (session.user as User | undefined)?.role !== "admin")
            throw createError({
                statusCode: 401,
                statusMessage: "unauthorized",
            });

        const query = getQuery(event);
        const { id } = QuerySchema.parse(query);

        const [existingImage] = await useDrizzle()
            .select()
            .from(tables.images)
            .where(eq(tables.images.id, id))
            .limit(1);

        if (!existingImage)
            throw createError({
                statusCode: 404,
                statusMessage: "object_not_found",
            });

        const usageChecks = await Promise.all([
            useDrizzle()
                .select({ count: count() })
                .from(tables.collectionsBanners)
                .where(eq(tables.collectionsBanners.imageId, id)),

            useDrizzle()
                .select({ count: count() })
                .from(tables.productImages)
                .where(eq(tables.productImages.imageId, id)),
        ]);

        const totalUsages = usageChecks.reduce(
            (sum, result) => sum + result[0].count,
            0,
        );

        if (totalUsages > 0)
            throw createError({
                statusCode: 409,
                statusMessage: "image_in_use",
                data: {
                    usages: totalUsages,
                },
            });

        await useDrizzle()
            .delete(tables.images)
            .where(eq(tables.images.id, id))
            .returning();

        return {
            code: "image-deleted",
        };
    },
);
