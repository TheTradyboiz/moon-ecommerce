<script setup lang="ts">
    import {
        Calendar,
        MapPin,
        MessageSquare,
        Truck,
        User,
    } from "lucide-vue-next";

    const { $localeRoute } = useNuxtApp();
    const { locale } = useI18n();
    const id = useRouteParams("id", -1, { transform: Number });

    useSetI18nParams()({
        "en-US": { id },
        "es-ES": { id },
    });

    const breadcrumb = useBreadcrumb();
    const route = useRoute();

    const { data } = useFetch(`/api/data/orders/${id.value}`, {
        method: "get",
    });

    const order = computed(() => data.value?.data);

    const { getStatusInfo } = useOrders();

    const mainCurrency = computed(() => {
        if (!order.value) return;
        return order.value.products[0]?.currency;
    });

    const statusInfo = computed(() => {
        if (!order.value) return;
        return getStatusInfo(order.value.status);
    });

    const fullAddress = computed(() => {
        if (!order.value) return;
        return makeFullAddress({ ...order.value });
    });

    const summary = computed(() => {
        if (!order.value || !mainCurrency.value) return;

        const subTotal = order.value.products.reduce(
            (acc, current) =>
                acc + Number(current.fullPrice) * Number(current.quantity),
            0,
        );

        const total = order.value.products.reduce((acc, current) => {
            const fullPrice = Number(current.fullPrice);
            const discount = Number(current.discount);

            return acc + fullPrice * (1 - discount) * current.quantity;
        }, 0);

        return {
            subTotal: useCurrency(subTotal, mainCurrency.value),
            discounts: useCurrency(subTotal - total, mainCurrency.value),
            total: useCurrency(total, mainCurrency.value),
            itemCount: order.value.products.length,
        };
    });

    const localizedProducts = computed(() => {
        if (!order.value) return [];

        return order.value.products.map((product) => {
            const translation = product.translations.find(
                (t) => t.locale === locale.value,
            );

            const localizedCategories = product.categories
                .map<Models.Category.Localized | undefined>((category) => {
                    const categoryTranslation = category.translations.find(
                        (t) => t.locale === locale.value,
                    );

                    if (!categoryTranslation) return;

                    return {
                        ...category,
                        createdAt: new Date(category.createdAt),
                        translations: categoryTranslation,
                    };
                })
                .filter((c) => c !== undefined);

            const displayPrice =
                Number(product.fullPrice) * (1 - Number(product.discount));

            return {
                ...product,
                translations: translation,
                categories: localizedCategories,
                displayPrice: useCurrency(displayPrice, product.currency),
                total: useCurrency(
                    displayPrice * product.quantity,
                    product.currency,
                ),
            };
        });
    });

    const localizedAnnotations = computed(() => {
        if (!order.value) return [];

        return order.value.annotations
            .filter((annotation) => annotation.locale === locale.value)
            .sort(
                (a, b) =>
                    new Date(b.createdAt).getTime() -
                    new Date(a.createdAt).getTime(),
            );
    });

    onMounted(() => {
        watch(
            order,
            () => {
                if (!order.value) return;

                breadcrumb.afterInit(() => [
                    {
                        type: "item",
                        label: `Pedido #${order.value?.id}`,
                        href: route.path,
                        key: "order:breadcrumb",
                    },
                ]);
            },
            { immediate: true, once: true, flush: "post" },
        );

        $fetch("/api/data/orders/exists", {
            method: "GET",
            query: {
                id: id.value,
            },
            onResponseError(error) {
                navigateTo(
                    $localeRoute({
                        path: "/",
                        query: {
                            error: error.response
                                .statusText as ServerResponse.ErrorType,
                        },
                    }),
                );

                return;
            },
        });
    });
</script>

<template>
    <div v-if="order" class="container px-4 mx-auto h-full">
        <Head>
            <Title>Pedido #{{ order.id }}</Title>
        </Head>
        <div class="grid lg:grid-cols-3 gap-8 mb-8">
            <div class="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <div class="flex items-center justify-between">
                            <div>
                                <CardTitle class="text-2xl"
                                    >Pedido #{{ data?.data.id }}</CardTitle
                                >
                                <p class="text-gray-600 mt-1">
                                    Realizado el
                                    {{
                                        new Date(
                                            order.createdAt,
                                        ).toLocaleString()
                                    }}
                                </p>
                            </div>
                            <Badge
                                v-if="statusInfo"
                                :class="[
                                    'border-0 cursor-default',
                                    statusInfo.class,
                                ]"
                            >
                                <component
                                    :is="statusInfo.icon"
                                    class="mr-1 size-3"
                                />
                                <span>
                                    {{ $t(statusInfo.label) }}
                                </span>
                            </Badge>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div class="grid md:grid-cols-2 gap-6">
                            <div>
                                <h4
                                    class="font-semibold mb-2 flex items-center"
                                >
                                    <MapPin
                                        class="mr-2 size-4 text-purple-600"
                                    />
                                    Direccion de Entrega
                                </h4>
                                <div class="text-sm text-gray-600">
                                    <p>{{ fullAddress }}</p>
                                </div>
                            </div>
                            <div>
                                <h4
                                    class="font-semibold mb-2 flex items-center"
                                >
                                    <Truck
                                        class="mr-2 size-4 text-purple-600"
                                    />
                                    Informacion de Envio
                                </h4>
                                <div class="text-sm text-gray-600 space-y-1">
                                    <p v-if="order.trackingNumber">
                                        <span class="font-medium"
                                            >Tracking:</span
                                        >
                                        {{
                                            new Date(
                                                order.trackingNumber,
                                            ).toLocaleString()
                                        }}
                                    </p>
                                    <p v-if="order.deliveredAt">
                                        <span class="font-medium"
                                            >Entregado:</span
                                        >
                                        {{
                                            new Date(
                                                order.deliveredAt,
                                            ).toLocaleString()
                                        }}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <Card v-if="summary">
                <CardHeader>
                    <CardTitle> Resumen del Pedido </CardTitle>
                </CardHeader>
                <CardContent>
                    <div class="space-y-3">
                        <div class="flex justify-between">
                            <span>{{
                                $t("models.shopping_bag.summary.subtotal", {
                                    count: summary.itemCount,
                                })
                            }}</span>
                            <span>{{ summary.subTotal.format() }}</span>
                        </div>

                        <div
                            v-if="summary.discounts.value > 0"
                            class="flex justify-between text-green-600"
                        >
                            <span class="font-medium">
                                {{ $t("models.shopping_bag.summary.savings") }}
                            </span>
                            <span>- {{ summary.discounts.format() }}</span>
                        </div>

                        <Separator />

                        <div class="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span class="text-purple-600">{{
                                summary.total.format()
                            }}</span>
                        </div>

                        <div>
                            <Button
                                class="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                            >
                                Volver a Comprar
                            </Button>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>

        <Card class="mb-8">
            <CardHeader>
                <CardTitle> Productos del Pedido </CardTitle>
            </CardHeader>
            <CardContent>
                <div class="space-y-4">
                    <div
                        v-for="product in localizedProducts"
                        :key="product.id"
                        class="flex items-center space-x-4 p-4 border rounded-lg"
                    >
                        <div class="relative size-18">
                            <NuxtImg
                                :src="product.mainImage.image"
                                class="object-cover rounded-lg w-full h-full"
                            />
                        </div>
                        <div
                            class="flex-1 flex flex-col gap-2 md:flex-row justify-between items-start md:items-center"
                        >
                            <div>
                                <h4 class="font-semibold">
                                    {{ product.translations?.name }}
                                </h4>
                                <div class="flex flex-wrap gap-2 mt-1">
                                    <Badge
                                        v-for="category in product.categories"
                                        :key="category.id"
                                        variant="secondary"
                                        class="text-xs"
                                    >
                                        {{ category.translations.name }}
                                    </Badge>
                                </div>
                                <div class="flex items-center space-x-2 mt-2">
                                    <span class="font-bold text-purple-600">{{
                                        product.displayPrice.format()
                                    }}</span>
                                    <Badge
                                        v-if="Number(product.discount) > 0"
                                        variant="outline"
                                        class="text-xs text-green-600 border-green-600"
                                    >
                                        -{{
                                            Math.round(
                                                Number(product.discount) * 100,
                                            )
                                        }}%
                                    </Badge>
                                </div>
                            </div>
                            <div class="text-right">
                                <p class="text-sm text-gray-600">
                                    Cantidad: {{ product.quantity }}
                                </p>
                                <p class="font-semibold">
                                    {{ product.total.format() }}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>

        <Card v-if="localizedAnnotations.length > 0">
            <CardHeader>
                <CardTitle class="flex items-center">
                    <MessageSquare class="mr-2 size-5 text-purple-600" />
                    Notas del Administrador
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div class="space-y-4">
                    <div
                        v-for="note in localizedAnnotations"
                        :key="note.id"
                        class="border-l-4 p-4 rounded-r-lg"
                    >
                        <div class="flex items-start justify-between mb-2">
                            <h4 class="font-semibold text-gray-900">
                                {{ note.title }}
                            </h4>
                            <div
                                class="flex items-center text-xs text-gray-500"
                            >
                                <Calendar class="mr-1 size-3" />
                                {{ new Date(note.createdAt).toLocaleString() }}
                            </div>
                        </div>
                        <p class="text-gray-700 mb-3">
                            {{ note.description }}
                        </p>
                        <div class="flex items-center text-xs text-gray-600">
                            <User class="mr-1 size-3" />
                            {{ note.author }}
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    </div>
</template>
