<script setup lang="ts">
    import currency from "currency.js";
    import { Trash } from "lucide-vue-next";

    interface Props {
        product: Models.Product.CardProduct;
    }

    const props = defineProps<Props>();
    defineEmits<{ handleDelete: [] }>();

    const { locale } = useI18n();

    const localizedData = computed<Models.Product.Translation.Base | undefined>(
        () => props.product.translations.find((t) => t.locale === locale.value),
    );

    const localizedCategories = computed(() =>
        props.product.categories
            .map((category) => {
                const translation = category.translations.find(
                    (t) => t.locale === locale.value,
                );

                if (!translation) return undefined;

                return { ...category, translations: translation };
            })
            .filter((category) => category !== undefined),
    );

    const normalPrice = computed(() =>
        useCurrency(props.product.fullPrice, props.product.currency),
    );

    const discountPrice = computed(() =>
        useCurrency(
            currency(props.product.fullPrice).multiply(
                1 - Number(props.product.discount),
            ).value,
            props.product.currency,
        ),
    );
</script>

<template>
    <div
        class="flex items-center space-x-4 p-4 border rounded-lg hover:bg-gray-50 transition-colors"
    >
        <div class="relative size-16 flex-shrink-0">
            <NuxtImg
                :src="product.mainImage.image"
                class="object-cover h-full w-full rounded-lg"
            />
        </div>
        <div class="flex-1 min-w-0">
            <div class="flex items-start justify-between">
                <div class="flex-1">
                    <h3 class="font-medium text-gray-900 truncate">
                        {{ localizedData?.name }}
                    </h3>
                    <p class="text-sm text-gray-500">#{{ product.id }}</p>
                    <div class="flex flex-wrap items-center space-x-2 mt-1">
                        <Badge
                            v-for="category in localizedCategories"
                            :key="category.id"
                            variant="outline"
                            class="text-sm"
                        >
                            {{ category.translations.name }}
                        </Badge>
                    </div>
                </div>

                <div class="text-right ml-4">
                    <div class="font-medium text-gray-900">
                        {{ discountPrice.format() }}
                    </div>
                    <template v-if="Number(product.discount) !== 0">
                        <div class="text-sm text-gray-500 line-through">
                            {{ normalPrice.format() }}
                        </div>
                    </template>
                    <div class="text-sm">
                        {{ product.quantityInInventory }} in Stock
                    </div>
                    <div class="text-sm">
                        {{ product.reservedQuantity }} reserved
                    </div>
                </div>

                <div class="ml-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        class="text-red-600 hover:text-red-700 hover:bg-red-50"
                        @click="$emit('handleDelete')"
                    >
                        <Trash class="size-4" />
                    </Button>
                </div>
            </div>
        </div>
    </div>
</template>
