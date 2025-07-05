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

    insert(values: Models.Image.Insert | Models.Image.Insert[]) {
        if (Array.isArray(values))
            return useDrizzle()
                .insert(tables.images)
                .values(values)
                .returning();

        return useDrizzle().insert(tables.images).values(values).returning();
    },
};
