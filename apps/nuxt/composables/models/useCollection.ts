export default function (id: Models.Collection["id"]) {
    const { locale } = useI18n();

    const { data } = useFetch(`/api/data/collections/${id}`, {
        method: "get",
    });

    const localizedData = computed(() => {
        if (!data.value) return;

        const translation = data.value.data.translations.find(
            (t) => t.locale === locale.value,
        );

        if (!translation) return;

        return translation;
    });

    return {
        data,
        localizedData,
    };
}
