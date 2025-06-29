export default async function (id: Models.Collection["id"]) {
    const { $localeRoute } = useNuxtApp();

    await $fetch("/api/data/collections/exists", {
        method: "GET",
        query: {
            id,
        },
        async onResponseError() {
            await navigateTo($localeRoute({ path: "/" }));
            return;
        },
    });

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
