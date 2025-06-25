
export default function () {
    const { locale } = useI18n();

    const { data, refresh } = useFetch("/api/data/collections", {
        method: "get",
        key: "get:collections",
    });

    const localizedData = computed(() => {
        if (!data.value) return;

        return data.value.data
            .map((collection) => {
                const translation = collection.translations.find(
                    (t) => t.locale === locale.value,
                );

                if (!translation) return;

                return {
                    ...collection,
                    translations: translation,
                };
            })
            .filter((collection) => collection !== undefined);
    });

    return {
        data,
        refresh,
        localizedData,
    };
}
