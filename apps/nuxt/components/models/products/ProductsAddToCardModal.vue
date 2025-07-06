<script setup lang="ts">
    import { Minus, Plus, X, Clock } from "lucide-vue-next";
    import type { H3Error } from "h3";

    interface Props {
        product: Models.Product.CardProduct;
    }

    const { product } = defineProps<Props>();

    const { t, locale } = useI18n({ useScope: "local" });
    const { $eventBus } = useNuxtApp();
    const { features } = useHomeFeatures();
    const { loading } = useLoading();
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

                if (!translation) return;

                return { ...category, translations: translation };
            })
            .filter((category) => category !== undefined),
    );

    const quantity = ref<number>(1);
    const total = computed(() => {
        return product.fullPrice
            .multiply(1 - product.discount.value)
            .multiply(quantity.value);
    });

    const stockMessage = computed(() => {
        if (product.status === "in-stock") {
            if (product.quantityInInventory <= 10) {
                return t("products.stock_status.limited", {
                    count: product.quantityInInventory,
                });
            }
            return t("products.stock_status.available");
        }

        if (product.status === "out-stock") {
            return t("products.stock_status.unavailable");
        }

        return t("products.stock_status.coming_soon");
    });

    function increment() {
        if (product.quantityInInventory === quantity.value) return;

        quantity.value++;
    }

    function decrement() {
        if (quantity.value <= 1) return;
        quantity.value--;
    }

    function addToCart() {
        loading.value = true;

        $fetch("/api/data/shopping-bag/add-product", {
            method: "POST",
            body: {
                productId: product.id,
                quantity: quantity.value,
            },
        })
            .then((response) => {
                modal.open.value = false;

                if (response.code === "product-added") {
                    toast.success(t("add_product.added.title"), {
                        description: t("add_product.added.description"),
                    });

                    $eventBus.emit("shopping-bag:product-count:refresh");

                    return;
                }

                if (response.code === "product-updated") {
                    toast.warning(t("add_product.updated.title"), {
                        description: t("add_product.updated.description"),
                    });

                    return;
                }
            })
            .catch((error: H3Error) => useServerErrorToast().handle(error))
            .finally(() => (loading.value = false));
    }
</script>

<template>
    <DialogContent class="max-w-[80dvw] sm:max-w-[65dvw] w-full max-h-[90vh]">
        <DialogHeader />

        <div class="space-y-6">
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
                        :average="product.rating.average"
                        :count="product.rating.count"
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
                                {{
                                    product.discount
                                        .multiply(100)
                                        .value.toFixed(0)
                                }}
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

            <div class="space-y-2">
                <Label>{{ t("products.categories_label") }}</Label>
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

            <div class="space-y-2">
                <div class="flex items-center justify-between">
                    <Label class="text-sm font-medium text-gray-700"
                        >Disponibilidad</Label
                    >
                    <div
                        class="flex items-center space-x-2"
                        :class="{
                            'text-orange-600':
                                product.status === 'in-stock' &&
                                product.quantityInInventory <= 10,

                            'text-green-600':
                                product.status === 'in-stock' &&
                                product.quantityInInventory > 10,

                            'text-red-500': product.status === 'out-stock',

                            'text-blue-600': product.status === 'soon',
                        }"
                    >
                        <div
                            v-if="product.status === 'in-stock'"
                            class="size-2 rounded-full"
                            :class="{
                                'bg-green-500':
                                    product.quantityInInventory > 10,
                                'bg-orange-600':
                                    product.quantityInInventory <= 10,
                            }"
                        />
                        <div
                            v-if="product.status === 'out-stock'"
                            class="size-2 bg-red-500 rounded-full"
                        />
                        <div
                            v-if="product.status === 'soon'"
                            class="size-2 bg-blue-500 rounded-full"
                        />
                        <span class="text-sm font-medium">{{
                            stockMessage
                        }}</span>
                    </div>
                </div>
            </div>

            <div v-if="product.status === 'in-stock'" class="space-y-4">
                <div class="flex items-center justify-between">
                    <Label class="text-lg font-semibold">{{
                        t("products.quantity_label")
                    }}</Label>
                    <div class="flex items-center space-x-3">
                        <Button
                            variant="outline"
                            size="icon"
                            class="size-10 bg-transparent"
                            :disabled="quantity <= 1"
                            @click="decrement"
                        >
                            <Minus />
                        </Button>

                        <div
                            class="h-16 text-center flex items-center select-none"
                        >
                            <span class="text-xl font-bold">
                                {{ quantity }}
                            </span>
                        </div>

                        <Button
                            variant="outline"
                            class="size-10 bg-transparent"
                            :disabled="quantity === product.quantityInInventory"
                            @click="increment"
                        >
                            <Plus />
                        </Button>
                    </div>
                </div>

                <div class="bg-gray-50 dark:bg-gray-800/40 rounded-lg p-4">
                    <div class="flex items-center justify-between">
                        <span class="text-lg font-semibold select-none"
                            >{{ t("products.total_label") }}:</span
                        >
                        <span class="text-2xl font-bold text-purple-600">{{
                            total.format()
                        }}</span>
                    </div>
                </div>
            </div>

            <div class="grid grid-cols-3 gap-4 py-4 border-y">
                <div
                    v-for="feature in features"
                    :key="feature.title"
                    class="text-center space-y-2"
                >
                    <div
                        class="size-8 rounded-full flex items-center justify-center mx-auto"
                        :class="feature.bg"
                    >
                        <component
                            :is="feature.icon"
                            class="size-4"
                            :class="feature.iconColor"
                        />
                    </div>
                    <div class="text-xs text-gray-600 dark:text-gray-400">
                        {{ $t(feature.title) }}
                    </div>
                </div>
            </div>

            <div class="flex flex-col sm:flex-row gap-3">
                <Button
                    v-if="product.status === 'in-stock'"
                    :disabled="loading"
                    class="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 h-12 transition-colors dark:text-white"
                    @click="addToCart"
                >
                    <template v-if="loading">
                        <div
                            class="animate-spin rounded-full size-4 border-b-2 border-white mr-2"
                        />
                    </template>

                    {{ t("products.title") }}
                </Button>

                <Button
                    v-if="product.status === 'out-stock'"
                    disabled
                    class="flex-1 bg-gray-400 text-white cursor-not-allowed select-none h-12"
                >
                    <X class="size-4 mr-2" />
                    {{ t("products.buttons.out_of_stock") }}
                </Button>

                <Button
                    v-if="product.status === 'soon'"
                    disabled
                    class="flex-1 bg-blue-500 text-white h-12 cursor-not-allowed select-none"
                >
                    <Clock class="size-4 mr-2" />
                    {{ t("products.buttons.coming_soon") }}
                </Button>

                <DialogClose as-child>
                    <Button variant="outline" class="sm:w-auto h-12">
                        {{ t("products.continue_button") }}
                    </Button>
                </DialogClose>
            </div>

            <div class="flex items-center gap-2">
                <SettingsLocale />
                <SettingsColorMode
                    :content-props="{
                        align: 'end',
                    }"
                />
            </div>
        </div>
    </DialogContent>
</template>

<i18n lang="yaml">
en-US:
    add_product:
        added:
            title: "Product added to the cart"
            description: "The product has been successfully added"
        updated:
            title: "Quantity updated"
            description: "The quantity of the product in the cart has been modified"

    products:
        title: "Add to Cart"
        quantity_label: "Quantity"
        total_label: "Total"
        continue_button: "Continue Shopping"
        add_to_cart_button: "Add to Cart"
        categories_label: "Categories"
        availability_label: "Availability"
        stock_status:
            available: "In Stock"
            limited: "Only {count} left"
            unavailable: "Out of Stock"
            coming_soon: "Coming Soon"
        buttons:
            out_of_stock: "Out of Stock"
            coming_soon: "Coming Soon"

es-ES:
    add_product:
        added:
            title: "Producto agregado al carrito"
            description: "El producto ha sido añadido exitosamente"
        updated:
            title: "Cantidad actualizada"
            description: "La cantidad del producto en el carrito ha sido modificada"

    products:
        title: "Agregar al carrito"
        quantity_label: "Cantidad"
        total_label: "Total"
        continue_button: "Continuar Viendo"
        add_to_cart_button: "Agregar al carrito"
        categories_label: "Categorías"
        availability_label: "Disponibilidad"
        stock_status:
            available: "Disponible"
            limited: "Solo quedan {count} unidades"
            unavailable: "Agotado"
            coming_soon: "Próximamente"
        buttons:
            out_of_stock: "Producto Agotado"
            coming_soon: "Próximamente Disponible"
</i18n>
