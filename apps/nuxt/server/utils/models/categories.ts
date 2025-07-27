export const Categories = {
    getInArray(ids: Models.Category.Base["id"][]) {
        return useDrizzle().query.categories.findMany({
            with: {
                translations: true,
            },
            where: inArray(tables.categories.id, ids),
        });
    },

    toMap(categories: Models.Category.Base[]) {
        return new Map(categories.map((category) => [category.id, category]));
    },
};
