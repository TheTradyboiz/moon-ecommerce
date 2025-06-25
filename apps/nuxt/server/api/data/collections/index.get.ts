type SuccessCode = "collections-sent";

interface Schema {
    data: {
        id: number;
        status: "active" | "inactive" | "soon";
        createdAt: Date;
        activeUntil: Date | null;
        translations: {
            name: string;
            id: number;
            description: string | null;
            locale: string;
            collectionId: number;
        }[];
        banners: {
            collectionId: number;
            imageId: number;
            isPrimary: boolean;
        }[];
    }[];
}

export default defineWrappedResponseHandler(
    async (): ServerResponse.Async<SuccessCode, Schema> => {
        const collections = await useDrizzle().query.collections.findMany({
            with: {
                translations: true,
                banners: true,
            },
            orderBy: asc(tables.collections.id),
        });

        return {
            code: "collections-sent",
            data: collections,
        };
    },
);
