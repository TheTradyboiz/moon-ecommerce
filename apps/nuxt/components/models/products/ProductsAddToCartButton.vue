<script setup lang="ts">
    import { X, Clock } from "lucide-vue-next";
    import type { H3Error } from "h3";

    interface Props {
        status: Models.Product.Base["status"];
        productId: Models.Product.Base["id"];
        quantity: MaybeRefOrGetter<number>;
    }

    const props = defineProps<Props>();

    const quantity = computed(() => toValue(props.quantity));

    const { $eventBus } = useNuxtApp();
    const { t } = useI18n({ useScope: "local" });
    const { loading } = useLoading();
    const modal = useModal();

    function addToCart() {
        loading.value = true;

        $fetch("/api/data/shopping-bag/add-product", {
            method: "POST",
            body: {
                productId: props.productId,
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
    <div class="flex-1">
        <Button
            v-if="status === 'in-stock'"
            :disabled="loading"
            class="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 h-12 transition-colors dark:text-white"
            @click="addToCart"
        >
            <template v-if="loading">
                <div
                    class="animate-spin rounded-full size-4 border-b-2 border-white mr-2"
                />
            </template>

            {{ t("title") }}
        </Button>

        <Button
            v-if="status === 'out-stock'"
            disabled
            class="w-full bg-gray-400 text-white cursor-not-allowed select-none h-12"
        >
            <X class="size-4 mr-2" />
            {{ t("buttons.out_of_stock") }}
        </Button>

        <Button
            v-if="status === 'soon'"
            disabled
            class="w-full bg-blue-500 text-white h-12 cursor-not-allowed select-none"
        >
            <Clock class="size-4 mr-2" />
            {{ t("buttons.coming_soon") }}
        </Button>
    </div>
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

    title: "Add to Cart"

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

    title: "Agregar al carrito"
    buttons:
        out_of_stock: "Producto Agotado"
        coming_soon: "Próximamente Disponible"
</i18n>
