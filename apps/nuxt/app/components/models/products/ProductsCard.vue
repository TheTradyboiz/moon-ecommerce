<script setup lang="ts">
    import currency from "currency.js";
    import { ShoppingBag } from "lucide-vue-next";

    interface Props {
        product: Models.Product.CardProduct;
    }

    const { product } = defineProps<Props>();

    const { locale } = useI18n();
    const modal = useModal();

    const translations = computed(() => {
        const translation = product.translations.find(
            (t) => t.locale === locale.value,
        );

        if (!translation) return;

        return translation;
    });

    const localizedCategories = computed<Models.Category.Localized[]>(() =>
        product.categories
            .map<Models.Category.Localized | undefined>((category) => {
                const translation = category.translations.find(
                    (t) => t.locale === locale.value,
                );

                if (!translation) return undefined;

                return { ...category, translations: translation };
            })
            .filter((category) => category !== undefined),
    );

    const discountPrice = computed(() => {
        return useCurrency(
            currency(product.fullPrice).multiply(1 - product.discount).value,
            product.currency,
        );
    });

    const normalPrice = computed(() => {
        return useCurrency(currency(product.fullPrice).value, product.currency);
    });

    function openAddToCardModal() {
        nextTick(() => {
            modal.loadComponent({
                loader: () =>
                    import(
                        "~/components/models/products/ProductsAddToCartModal.vue"
                    ),
                props: {
                    product,
                },
                key: "card:product",
            });

            modal.open.value = true;
        });
    }
</script>

<template>
    <Card
        class="grow pt-0 group cursor-default border-0 shadow-lg hover:shadow-2xl transition-all duration-300"
    >
        <div class="relative overflow-hidden">
            <NuxtImg
                :src="product.mainImage.image"
                width="400"
                height="400"
                class="w-full h-64 object-cover rounded-t-lg"
            />

            <Badge
                v-if="product.discount !== 0"
                variant="destructive"
                class="absolute bottom-2 left-2"
            >
                - {{ (product.discount * 100).toFixed(0) }}%
            </Badge>

            <ModelsProductsFavoriteButton
                :product-id="product.id"
                :initial-favorite="product.favorite"
                class="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
            />
        </div>

        <CardContent class="p-4">
            <h3 class="mb-2 flex items-center justify-between">
                <span
                    class="font-semibold group-hover:text-purple-600 transition-colors"
                >
                    {{ translations?.name }}
                </span>

                <template
                    v-if="
                        product.status === 'in-stock'
                        && product.quantityInInventory
                            - product.reservedQuantity
                            <= 10
                    "
                >
                    <Badge class="bg-orange-100 text-orange-700 text-xs">
                        {{
                            $t("models.products.stock_status.limited_short", {
                                count:
                                    product.quantityInInventory
                                    - product.reservedQuantity,
                            })
                        }}
                    </Badge>
                </template>

                <template v-if="product.status === 'out-stock'">
                    <Badge class="bg-red-100 text-red-700 text-xs">
                        {{ $t("models.products.stock_status.unavailable") }}
                    </Badge>
                </template>

                <template v-if="product.status === 'soon'">
                    <Badge class="bg-blue-100 text-blue-700 text-xs">
                        {{ $t("models.products.stock_status.coming_soon") }}
                    </Badge>
                </template>
            </h3>

            <StarRatings
                :average="product.ratings.average"
                :count="product.ratings.count"
                class="mb-2"
            />

            <div class="flex flex-wrap gap-1 mb-2">
                <Badge
                    v-for="category in localizedCategories"
                    :key="category.id"
                    variant="outline"
                    class="text-xs px-1 py-0 h-5 cursor-pointer"
                >
                    {{ category.translations.name }}
                </Badge>

                <template v-if="localizedCategories.length > 2">
                    <Badge variant="outline" class="text-xs px-1 py-0 h-5">
                        +{{ localizedCategories.length - 2 }}
                    </Badge>
                </template>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                    <template v-if="product.discount !== 0">
                        <span
                            class="font-bold text-lg group-hover:text-purple-600 transition-colors"
                        >
                            {{ discountPrice.format() }}
                        </span>
                        <span class="text-sm text-gray-500 line-through">
                            {{ normalPrice.format() }}
                        </span>
                    </template>

                    <template v-else>
                        <span class="font-semibold text-lg">
                            {{ normalPrice.format() }}
                        </span>
                    </template>

                    <div class="font-semibold">
                        {{ product.currency }}
                    </div>
                </div>

                <div class="space-x-2 flex items-center">
                    <Button variant="outline" as-child>
                        <NuxtLink
                            :to="
                                $localeRoute({
                                    name: 'products-id',
                                    params: { id: product.id },
                                })
                            "
                        >
                            {{ $t("models.products.buttons.details") }}
                        </NuxtLink>
                    </Button>

                    <Button
                        size="sm"
                        class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 cursor-pointer"
                        @click="openAddToCardModal()"
                    >
                        <ShoppingBag class="h-3 w-3" />
                    </Button>
                </div>
            </div>
        </CardContent>
    </Card>
</template>
