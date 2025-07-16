<script setup lang="ts">
    interface Props {
        product: Models.Product.CardProduct;
    }

    const { product } = defineProps<Props>();
    const { locale } = useI18n();

    const translations = computed(() => {
        const translation = product.translations.find(
            (t) => t.locale === locale.value,
        );

        if (!translation) return;

        return translation;
    });
</script>

<template>
    <div class="flex items-start space-x-4">
        <div class="relative size-24 flex-shrink-0">
            <NuxtImg
                :src="product.mainImage.image"
                class="object-cover h-full rounded-lg"
            />
        </div>
        <div class="flex-1 space-y-2">
            <h3 class="text-xl font-bold">
                {{ translations?.name }}
            </h3>
            <StarRatings
                :average="product.ratings.average"
                :count="product.ratings.count"
            />
            <div class="flex items-center space-x-2">
                <template v-if="product.discount.value !== 0">
                    <span class="font-bold text-2xl text-purple-600">
                        {{
                            product.fullPrice
                                .multiply(1 - product.discount.value)
                                .format()
                        }}
                    </span>
                    <span class="text-lg text-gray-500 line-through">
                        {{ product.fullPrice.format() }}
                    </span>

                    <Badge class="text-white bg-red-500">
                        -
                        {{ product.discount.multiply(100).value.toFixed(0) }}
                        %
                    </Badge>
                </template>

                <template v-else>
                    <span class="font-semibold text-lg">
                        {{ product.fullPrice.format() }}
                    </span>
                </template>

                <div class="font-semibold">
                    {{ product.currency }}
                </div>
            </div>
        </div>
    </div>
</template>
