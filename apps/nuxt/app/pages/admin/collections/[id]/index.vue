<script setup lang="ts">
    import type { Locale } from "#i18n";

    const { $localeRoute } = useNuxtApp();
    const id = useRouteParams("id", -1, { transform: Number });

    useSetI18nParams()({
        "en-US": { id: id.value },
        "es-ES": { id: id.value },
    });

    const { locale } = useI18n();
    const editingLocale = useState<Locale>(() => locale.value);

    const route = useRoute();
    const breadcrumb = useBreadcrumb();

    const { collection, localizedData } = useCollection(id);
    const translationsMap = useState(
        `collection:${id.value}:translations`,
        () => new Map<Locale, Omit<Models.Collection.Translation, "locale">>(),
    );
    const originalTranslationsMap = useState(
        `collection:${id.value}:translations:original`,
        () => new Map<Locale, Omit<Models.Collection.Translation, "locale">>(),
    );

    const currentTranslation = computed(() =>
        translationsMap.value.get(editingLocale.value),
    );

    const hasChanges = computed(() => {
        const initialTranslations = originalTranslationsMap.value.get(
            editingLocale.value,
        );
        const modifiedTranslations = translationsMap.value.get(
            editingLocale.value,
        );

        if (!initialTranslations || !modifiedTranslations) return false;

        return (
            JSON.stringify(initialTranslations) !==
            JSON.stringify(modifiedTranslations)
        );
    });

    onMounted(() => {
        whenever(
            localizedData,
            () => {
                breadcrumb.afterInit(() => [
                    {
                        type: "item",
                        label: localizedData.value?.name || "",
                        href: route.path,
                        key: "collection:collection",
                        parent: {
                            type: "link",
                        },
                    },
                ]);
            },
            { immediate: true, once: true, flush: "post" },
        );

        watchEffect(() => {
            if (!collection.value?.data) return;

            collection.value.data.translations.forEach((translation) => {
                const localeCode = translation.locale as Locale;

                translationsMap.value.set(localeCode, {
                    ...translation,
                });

                originalTranslationsMap.value.set(localeCode, {
                    ...translation,
                });
            });
        });

        $fetch("/api/data/collections/exists", {
            method: "GET",
            query: {
                id: id.value,
            },
            onResponseError() {
                navigateTo(
                    $localeRoute({
                        name: "admin-collections",
                        query: {
                            error: "object_not_found" satisfies ServerResponse.ErrorType,
                        },
                    }),
                );
                return;
            },
        });
    });
</script>

<template>
    <div>
        <Head>
            <Title v-if="localizedData">{{ localizedData.name }}</Title>
        </Head>

        <section class="container px-4 mx-auto">
            <div class="grid lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <div class="flex items-center justify-between">
                                <CardTitle class="font-bold text-lg"
                                    >Informacion Basica</CardTitle
                                >
                                <SettingsLocale
                                    v-model="editingLocale"
                                    behavior="select"
                                />
                            </div>
                        </CardHeader>

                        <CardContent class="space-y-6">
                            <Alert class="bg-blue-50">
                                <AlertTitle class="text-blue-800">
                                    Editando en
                                    <span class="font-bold underline">
                                        {{ editingLocale }}
                                    </span>
                                </AlertTitle>
                                <AlertDescription>
                                    Los cambios se guardaran para este idioma.
                                </AlertDescription>
                            </Alert>

                            <template v-if="currentTranslation">
                                <ModelsCollectionsAdminEditFields
                                    :editing-locale="editingLocale"
                                    :original-translations-map="
                                        originalTranslationsMap
                                    "
                                    :translations-map="translationsMap"
                                />
                            </template>
                        </CardContent>
                    </Card>
                </div>

                <div class="space-y-6">
                    <ModelsCollectionsAdminEditFieldsActionsCard
                        :id="id"
                        :has-changes="hasChanges"
                    />
                </div>
            </div>
        </section>
    </div>
</template>
