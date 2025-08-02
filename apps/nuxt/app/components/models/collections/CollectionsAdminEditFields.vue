<script setup lang="ts">
    import { X } from "lucide-vue-next";
    import type { Locale } from "#i18n";

    interface Props {
        originalTranslationsMap: MaybeRefOrGetter<
            Map<Locale, Omit<Models.Collection.Translation, "locale">>
        >;
        translationsMap: MaybeRefOrGetter<
            Map<Locale, Omit<Models.Collection.Translation, "locale">>
        >;
        editingLocale: MaybeRefOrGetter<Locale>;
    }

    const componentKey = ref<string>(Date.now().toString());

    const props = defineProps<Props>();
    const { originalTranslationsMap, translationsMap, editingLocale } =
        useReactiveProps(props);

    const originalTranslation = computed(() =>
        originalTranslationsMap.value.get(editingLocale.value),
    );

    function updateTranslationField(
        field: keyof Omit<Models.Collection.Translation, "locale">,
        value: string,
    ) {
        const translation = translationsMap.value.get(editingLocale.value);
        if (translation && field in translation) {
            translationsMap.value.set(editingLocale.value, {
                ...translation,
                [field]: value.trim(),
            });
        }
    }

    function resetField(
        field: keyof Omit<Models.Collection.Translation, "locale">,
    ) {
        if (!originalTranslation.value) return;

        const translation = translationsMap.value.get(editingLocale.value);
        if (!translation) return;

        translationsMap.value.set(editingLocale.value, {
            ...translation,
            [field]: originalTranslation.value[field] ?? "",
        });

        componentKey.value = Date.now().toString();
    }
</script>

<template>
    <div
        :key="`${editingLocale}-${componentKey}`"
        class="flex flex-col space-y-6"
    >
        <div class="flex items-end space-x-2">
            <div class="flex-1 space-y-2">
                <Label for="name"
                    >Nombre de la Coleccion
                    <span class="text-red-500">*</span></Label
                >
                <Input
                    :default-value="translationsMap.get(editingLocale)?.name"
                    name="name"
                    @update:model-value="
                        (value: string) =>
                            updateTranslationField('name', value.toString())
                    "
                />
            </div>
            <template
                v-if="
                    translationsMap.get(editingLocale)?.name !==
                    originalTranslationsMap.get(editingLocale)?.name
                "
            >
                <Button
                    variant="destructive"
                    size="icon"
                    @click="() => resetField('name')"
                >
                    <X class="size-4" />
                </Button>
            </template>
        </div>

        <div class="flex items-start space-x-2">
            <div class="flex-1 space-y-2">
                <Label for="description"> Descripcion Corta </Label>
                <Textarea
                    :default-value="
                        translationsMap.get(editingLocale)?.description ?? ''
                    "
                    name="description"
                    class="resize-none"
                    @update:model-value="
                        (value: string) =>
                            updateTranslationField(
                                'description',
                                value.toString(),
                            )
                    "
                />
            </div>
            <template
                v-if="
                    translationsMap.get(editingLocale)?.description !==
                    originalTranslationsMap.get(editingLocale)?.description
                "
            >
                <Button
                    variant="destructive"
                    size="icon"
                    class="mt-[22px]"
                    @click="() => resetField('description')"
                >
                    <X class="size-4" />
                </Button>
            </template>
        </div>

        <div class="flex items-start space-x-2">
            <div class="flex-1 space-y-2">
                <Label for="long-description"> Descripcion Larga </Label>
                <Textarea
                    :default-value="
                        translationsMap.get(editingLocale)?.longDescription ??
                        ''
                    "
                    name="long-description"
                    class="resize-y"
                    @update:model-value="
                        (value: string) =>
                            updateTranslationField(
                                'longDescription',
                                value.toString(),
                            )
                    "
                />
            </div>
            <template
                v-if="
                    translationsMap.get(editingLocale)?.longDescription !==
                    originalTranslationsMap.get(editingLocale)?.longDescription
                "
            >
                <Button
                    variant="destructive"
                    size="icon"
                    class="mt-[22px]"
                    @click="() => resetField('longDescription')"
                >
                    <X class="size-4" />
                </Button>
            </template>
        </div>
    </div>
</template>
