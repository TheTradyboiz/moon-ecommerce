export default function () {
    const { locale } = useI18n();

    const { data, refresh } = useFetch("/api/data/collections", {
        method: "get",
        key: "use-collections:get",
    });

    const localizedData = computed(() => {
        if (!data.value)
            return;

        return data.value.data
            .map((collection) => {
                const translation = collection.translations.find(
                    t => t.locale === locale.value,
                );

                if (!translation)
                    return undefined;

                return {
                    ...collection,
                    translations: translation,
                };
            })
            .filter(collection => collection !== undefined);
    });

    const featuredCollections = computed(() => {
        if (!localizedData.value)
            return;

        return localizedData.value.slice(
            0,
            CONSTANTS.COMPONENTS.HOME.FEATURED_COLLECTION_COUNT,
        );
    });

    const restCollections = computed(() => {
        if (!localizedData.value)
            return;

        return localizedData.value.slice(
            CONSTANTS.COMPONENTS.HOME.FEATURED_COLLECTION_COUNT,
        );
    });

    return {
        data,
        refresh,
        localizedData,
        featuredCollections,
        restCollections,
    };
}
