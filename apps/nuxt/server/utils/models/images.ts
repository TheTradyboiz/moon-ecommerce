import { pipe } from "effect";

interface ImageRelationLike {
    isPrimary: boolean;
    imageId: Models.Image.Base["id"];
}

export const Images = {
    getById({
        id,
    }: Pick<Models.Image.Select, "id">): Promise<Models.Image.Select[]> {
        return useDrizzle()
            .select()
            .from(tables.images)
            .where(eq(tables.images.id, id))
            .limit(1);
    },

    getInArray(ids: Models.Image.Select["id"][]) {
        return useDrizzle()
            .select()
            .from(tables.images)
            .where(inArray(tables.images.id, ids));
    },

    getCount() {
        return useDrizzle().select({ count: count() }).from(tables.images);
    },

    getMainImage<T extends ImageRelationLike>(
        images: T[],
        map: Map<Models.Image.Base["id"], Models.Image.Select>,
    ) {
        return pipe(
            images.find((image) => image.isPrimary),
            (image) => {
                if (!image)
                    return this.toSorted(
                        ...images
                            .map((item) => map.get(item.imageId))
                            .filter((v) => v !== undefined),
                    )[0];

                const img = map.get(image.imageId);

                if (!img)
                    return this.toSorted(
                        ...images
                            .map((item) => map.get(item.imageId))
                            .filter((v) => v !== undefined),
                    )[0];

                return img;
            },
        );
    },

    insert(values: Models.Image.Insert | Models.Image.Insert[]) {
        if (Array.isArray(values))
            return useDrizzle()
                .insert(tables.images)
                .values(values)
                .returning();

        return useDrizzle().insert(tables.images).values(values).returning();
    },

    toMap(...images: Models.Image.Select[]) {
        return new Map(images.map((image) => [image.id, image]));
    },

    toSorted(...images: Models.Image.Select[]) {
        return images.sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
        );
    },
};
