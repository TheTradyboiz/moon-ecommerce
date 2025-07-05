<script setup lang="ts">
    import { Minus, Plus } from "lucide-vue-next";
    import { ServerResponseCodes } from "~/types/server-response-codes";
    import type { H3Error } from "h3";

    interface Props {
        product: Models.Product.LocalizedCardProduct;
    }

    const props = defineProps<Props>();

    const { t } = useI18n();
    const { $eventBus } = useNuxtApp();
    const { features } = useHomeFeatures();
    const { loading } = useLoading();
    const modal = useModal();

    const quantity = ref<number>(1);
    const total = computed(() => {
        return props.product.fullPrice
            .multiply(1 - props.product.discount.value)
            .multiply(quantity.value);
    });

    function increment() {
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
                productId: props.product.id,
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
                        },
                    );

                    $eventBus.emit("shopping-bag:product-count:refresh");

                    return;
                }

                if (response.code === "product-updated") {
                    toast.warning(
                        t("models.shopping_bag.add_product.updated.title"),
                        {
                            description: t(
                                "models.shopping_bag.add_product.updated.description",
                            ),
                        },
                    );

                    return;
                }
            })
            .catch((error: H3Error) => {
                const { ErrorCode } = ServerResponseCodes;

                switch (error.statusMessage) {
                    case ErrorCode.UnAuthorized: {
                        break;
                    }

                    default:
                        console.error(error);
                }
            })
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
                        {{ product.translations.name }}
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
                <Label>Categorias</Label>
                <div class="flex flex-wrap gap-2">
                    <Badge
                        v-for="category in product.categories"
                        :key="category.id"
                        variant="secondary"
                        class="bg-purple-100 text-purple-700 hover:bg-purple-200 text-xs transition-colors dark:text-white dark:bg-blue-500"
                    >
                        {{ category.translations.name }}
                    </Badge>
                </div>
            </div>

            <div class="space-y-4">
                <div class="flex items-center justify-between">
                    <Label class="text-lg font-semibold">Cantidad</Label>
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
                            @click="increment"
                        >
                            <Plus />
                        </Button>
                    </div>
                </div>

                <div class="bg-gray-50 dark:bg-gray-800/40 rounded-lg p-4">
                    <div class="flex items-center justify-between">
                        <span class="text-lg font-semibold select-none"
                            >Total:</span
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
                    :disabled="loading"
                    class="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 h-12 transition-colors dark:text-white"
                    @click="addToCart"
                >
                    <template v-if="loading">
                        <div
                            class="animate-spin rounded-full size-4 border-b-2 border-white mr-2"
                        />
                    </template>

                    Agregar al carrito
                </Button>
                <DialogClose as-child>
                    <Button variant="outline" class="sm:w-auto h-12">
                        Continuar Viendo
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
