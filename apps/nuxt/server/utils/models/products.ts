export const Products = {
    exists({ id }: Pick<Models.Product.Base, "id">) {
        return useDrizzle()
            .select()
            .from(tables.products)
            .where(eq(tables.products.id, id))
            .limit(1);
    },

    Translations: {
        toSpecs(
            rawTranslations: Models.Product.Translation.Select[],
        ): Models.Product.Translation.Base[] {
            return rawTranslations.map<Models.Product.Translation.Base>(
                (t) => ({
                    ...t,
                    specs: t.specs as Models.Product.Specs.Union[],
                }),
            );
        },
    },
};
