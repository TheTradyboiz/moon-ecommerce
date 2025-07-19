<script setup lang="ts">
    import { Trash } from "lucide-vue-next";

    interface Props {
        product: Prettify<
            Models.Product.Base & {
                mainImage: Models.Image.Base;
                quantity: number;
            }
        >;
        productQuantities: Map<number, number>;
    }

    const { product, productQuantities } = defineProps<Props>();

    const { locale } = useI18n();
    const { deleteProduct } = useShoppingBag();
    const confirmation = useConfirmationModal();

    const translations = computed(() => {
        const translation = product.translations.find(
            (t) => t.locale === locale.value,
        );

        return translation;
    });

    const categories = computed<Models.Category.Localized[]>(() => {
        return product.categories
            .map((category) => {
                const translation = category.translations.find(
                    (t) => t.locale === locale.value,
                );

                if (!translation) return;

                return {
                    ...category,
                    createdAt: new Date(category.createdAt),
                    translations: translation,
                };
            })
            .filter((c) => c !== undefined);
    });

    const fullPrice = computed(() =>
        useCurrency(product.fullPrice, product.currency),
    );

    const discount = computed(() => Number(product.discount));

    function handleDelete() {
        confirmation.show({
            action: () => deleteProduct({ id: product.id }),
        });
    }
</script>

<template>
    <div class="border shadow-md rounded-lg flex flex-col sm:flex-row group">
        <div class="flex-shrink-0 w-full sm:w-42">
            <NuxtImg
                :src="product.mainImage.image"
                class="h-64 sm:h-full w-full object-cover rounded-t-lg sm:rounded-l-lg sm:rounded-t-none"
            />
        </div>

        <div class="flex-1 p-4 flex flex-col items-start space-y-3">
            <div class="w-full flex items-start justify-between">
                <div class="flex flex-col space-y-2">
                    <h3 class="text-xl font-bold text-purple-600">
                        {{ translations?.name }}
                    </h3>

                    <div class="flex flex-wrap gap-2">
                        <Badge
                            v-for="category in categories"
                            :key="category.id"
                            variant="outline"
                        >
                            {{ category.translations.name }}
                        </Badge>
                    </div>
                </div>

                <Button
                    variant="ghost"
                    size="icon"
                    class="hover:text-red-500 transition-colors hover:bg-gray-100/10 cursor-pointer"
                    @click="handleDelete"
                >
                    <Trash class="size-4" />
                </Button>
            </div>

            <div class="w-full flex justify-between items-center space-x-2">
                <div class="flex items-center space-x-2">
                    <template v-if="discount !== 0">
                        <span class="font-bold text-lg text-purple-600">
                            {{ fullPrice.multiply(1 - discount).format() }}
                        </span>

                        <span class="text-sm text-gray-500 line-through">
                            {{ fullPrice.format() }}
                        </span>

                        <Badge class="bg-rose-500">
                            -
                            {{ (discount * 100).toFixed(0) }}%
                        </Badge>
                    </template>

                    <template v-else>
                        <span class="font-semibold text-lg">
                            {{ fullPrice.format() }}
                        </span>
                    </template>

                    <div class="font-semibold">
                        {{ product.currency }}
                    </div>
                </div>
            </div>

            <div class="w-full flex items-center justify-between space-x-2">
                <ModelsProductsQuantitySelector
                    :label="false"
                    :model-value="productQuantities.get(product.id)"
                    :max-quantity="
                        product.quantityInInventory - product.reservedQuantity
                    "
                    @update:model-value="
                        (value) => productQuantities.set(product.id, value)
                    "
                />

                <ModelsProductsAddToCartButton
                    v-if="
                        productQuantities.size > 0 &&
                        product.quantity !== productQuantities.get(product.id)
                    "
                    class="h-full"
                    :status="product.status"
                    :product-id="product.id"
                    :quantity="
                        productQuantities.get(product.id) || product.quantity
                    "
                    message="models.shopping_bag.update_product_quantity"
                />
            </div>
        </div>
    </div>
</template>
