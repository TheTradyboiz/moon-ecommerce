<script setup lang="ts">
    import { X, Clock } from "lucide-vue-next";
    import type { H3Error } from "h3";

    interface Props {
        status: Models.Product.Base["status"];
        productId: Models.Product.Base["id"];
        quantity: MaybeRefOrGetter<number>;
        message?: string;
    }

    defineOptions({
        inheritAttrs: false,
    });

    const { $localeRoute } = useNuxtApp();

    const props = defineProps<Props>();

    const quantity = computed(() => toValue(props.quantity));

    const { $eventBus } = useNuxtApp();
    const { t } = useI18n();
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
                    toast.success(
                        t("models.shopping_bag.add_product.added.title"),
                        {
                            description: t(
                                "models.shopping_bag.add_product.added.description",
                            ),
                            action: {
                                label: t("models.shopping_bag.buttons.see"),
                                async onClick() {
                                    await navigateTo(
                                        $localeRoute({ name: "shopping-bag" }),
                                    );
                                },
                            },
                        },
                    );

                    $eventBus.emit("shopping-bag:product-count:refresh");
                    $eventBus.emit("shopping-bag:update");

                    return;
                }

                if (response.code === "product-updated") {
                    toast.warning(
                        t("models.shopping_bag.add_product.updated.title"),
                        {
                            description: t(
                                "models.shopping_bag.add_product.updated.description",
                            ),
                            action: {
                                label: t("models.shopping_bag.buttons.see"),
                                async onClick() {
                                    await navigateTo(
                                        $localeRoute({ name: "shopping-bag" }),
                                    );
                                },
                            },
                        },
                    );

                    $eventBus.emit("shopping-bag:update");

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
            v-bind="$attrs"
            @click="addToCart"
        >
            <template v-if="loading">
                <div
                    class="animate-spin rounded-full size-4 border-b-2 border-white mr-2"
                />
            </template>

            <template v-if="message">
                {{ $t(message) }}
            </template>

            <template v-else>
                {{ $t("models.shopping_bag.buttons.add") }}
            </template>
        </Button>

        <Button
            v-if="status === 'out-stock'"
            disabled
            v-bind="$attrs"
            class="w-full bg-gray-400 text-white cursor-not-allowed select-none h-12"
        >
            <X class="size-4 mr-2" />
            {{ $t("models.products.buttons.out_of_stock") }}
        </Button>

        <Button
            v-if="status === 'soon'"
            disabled
            class="w-full bg-blue-500 text-white h-12 cursor-not-allowed select-none"
            v-bind="$attrs"
        >
            <Clock class="size-4 mr-2" />
            {{ $t("models.products.buttons.coming_soon") }}
        </Button>
    </div>
</template>
