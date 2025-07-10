<script setup lang="ts">
    interface Props {
        product: Models.Product.CardProduct;
    }

    const { product } = defineProps<Props>();
    const { locale, t } = useI18n({ useScope: "local" });

    const localizedCategories = computed<Models.Category.Localized[]>(() =>
        product.categories
            .map<Models.Category.Localized | undefined>((category) => {
                const translation = category.translations.find(
                    (t) => t.locale === locale.value,
                );

                if (!translation) return;

                return { ...category, translations: translation };
            })
            .filter((category) => category !== undefined),
    );
</script>

<template>
    <div class="space-y-2">
        <Label>{{ t("models.categories.label") }}</Label>
        <div class="flex flex-wrap gap-2">
            <Badge
                v-for="category in localizedCategories"
                :key="category.id"
                variant="secondary"
                class="bg-purple-100 text-purple-700 hover:bg-purple-200 text-xs transition-colors dark:text-white dark:bg-blue-500"
            >
                {{ category.translations.name }}
            </Badge>
        </div>
    </div>
</template>
