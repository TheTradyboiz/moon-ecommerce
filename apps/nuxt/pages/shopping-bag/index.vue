<script setup lang="ts">
    definePageMeta({
        title: "pages.shopping_bag.title",
        breadcrumb: {
            type: "item",
            label: "pages.shopping_bag.title",
            parent: {
                type: "link",
            },
        },
    });

    const { $eventBus } = useNuxtApp();
    const { t } = useI18n({ useScope: "local" });

    const { data, refresh } = useFetch("/api/data/shopping-bag/products", {
        method: "get",
        key: "shopping-bag:products",
    });

    const productQuantities = ref(new Map<number, number>());
    const hasMixedCurrencies = ref(false);

    const parsedData = computed(() => {
        if (!data.value) return;

        return data.value.data.map((product) => ({
            ...product,
            createdAt: new Date(product.createdAt),
            updatedAt: new Date(product.updatedAt),
            categories: product.categories.map((category) => ({
                ...category,
                createdAt: new Date(category.createdAt),
            })),
            mainImage: {
                ...product.mainImage,
                createdAt: new Date(product.mainImage.createdAt),
            },
            translations: product.translations.map((translation) => ({
                ...translation,
                specs: translation.specs as Models.Product.Specs.Union[],
            })),
            ratings: { ...product.ratings },
        }));
    });

    const mainCurrency = computed(() => {
        if (!parsedData.value) return;
        return parsedData.value[0].currency;
    });

    const summary = computed(() => {
        if (!parsedData.value || !mainCurrency.value) return;

        const subTotal = parsedData.value.reduce(
            (acc, current) =>
                acc + Number(current.fullPrice) * Number(current.quantity),
            0,
        );

        const total = parsedData.value.reduce((acc, current) => {
            const fullPrice = Number(current.fullPrice);
            const discount = Number(current.discount);

            return acc + fullPrice * (1 - discount) * current.quantity;
        }, 0);

        return {
            subTotal: useCurrency(subTotal, mainCurrency.value),
            discounts: useCurrency(subTotal - total, mainCurrency.value),
            total: useCurrency(total, mainCurrency.value),
            itemCount: parsedData.value.length,
        };
    });

    onMounted(() => {
        watchEffect(() => {
            if (parsedData.value) {
                productQuantities.value = new Map(
                    parsedData.value.map((product) => [
                        product.id,
                        product.quantity,
                    ]),
                );

                const currencies = new Set(
                    parsedData.value.map((p) => p.currency),
                );

                hasMixedCurrencies.value = currencies.size > 1;
            }
        });

        $eventBus.on("shopping-bag:update", () => refresh());
    });

    onBeforeUnmount(() => {
        $eventBus.off("shopping-bag:update");
    });
</script>

<template>
    <ShoppingBagEmpty v-if="!data?.data || data.data.length === 0" />

    <div v-else class="container px-4 py-8 h-full">
        <div class="grid lg:grid-cols-3 gap-8 lg:h-full">
            <div class="lg:col-span-2 space-y-6">
                <div class="flex items-center justify-between">
                    <h1 class="text-3xl font-bold">Tu Carrito</h1>
                    <div class="sr-only">Just for announcements</div>
                </div>

                <div class="space-y-4">
                    <ModelsShoppingBagProductCard
                        v-for="product in parsedData"
                        :key="product.id"
                        :product="product"
                        :product-quantities="productQuantities"
                    />
                </div>
            </div>

            <Card v-if="summary">
                <CardHeader>
                    <CardTitle>Resumen del Pedido</CardTitle>
                </CardHeader>
                <CardContent class="flex flex-col justify-between h-full">
                    <div class="space-y-3">
                        <div class="flex justify-between">
                            <span
                                >SubTotal ({{
                                    summary.itemCount
                                }}
                                productos)</span
                            >
                            <span>{{ summary.subTotal.format() }}</span>
                        </div>

                        <div
                            v-if="summary.discounts.value > 0"
                            class="flex justify-between text-green-600"
                        >
                            <span class="font-medium">Ahorros</span>
                            <span>{{
                                summary.discounts.multiply(-1).format()
                            }}</span>
                        </div>

                        <div class="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span>{{ summary.total.format() }}</span>
                        </div>

                        <div
                            class="mt-4 space-y-2 text-gray-700 text-sm leading-relaxed"
                        >
                            <p>
                                <span class="font-bold"
                                    >{{ t("shipping.title") }}:</span
                                >
                                {{ t("shipping.body") }}
                            </p>
                            <p>
                                <span class="font-bold"
                                    >{{ t("shipping.how.title") }}:</span
                                >
                                {{ t("shipping.how.body") }}
                            </p>
                            <p>
                                <span class="font-bold"
                                    >{{ t("shipping.important.title") }}:</span
                                >
                                {{ t("shipping.important.body") }}
                            </p>
                            <p>
                                <span class="font-bold"
                                    >{{ t("shipping.currency.title") }}:</span
                                >
                                {{
                                    t("shipping.currency.body", {
                                        currency: mainCurrency,
                                    })
                                }}
                            </p>
                            <p>
                                <span class="font-bold"
                                    >{{ t("shipping.questions.title") }}:</span
                                >
                                {{ t("shipping.questions.body") }}
                            </p>
                        </div>
                    </div>

                    <div>
                        <Button
                            class="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-colors"
                        >
                            {{ t("shipping.place_order") }}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    </div>
</template>

<i18n lang="yaml">
es-ES:
    shipping:
        title: "Envío a coordinar"
        body: "El costo y método de envío no están incluidos en el total mostrado arriba. Una vez realices tu pedido, nuestro equipo se pondrá en contacto contigo para coordinar la entrega y definir el valor exacto del envío según tu ubicación y la disponibilidad de transportadoras."

        how:
            title: "¿Cómo funciona?"
            body: "Al finalizar tu compra, recibirás una confirmación y posteriormente te contactaremos por WhatsApp, correo electrónico o llamada telefónica para acordar los detalles del despacho. El valor del envío puede variar dependiendo de la ciudad, el peso y el volumen de los productos adquiridos."

        important:
            title: "Importante"
            body: "El pago del envío se realiza de manera independiente al valor de los productos y puede ser gestionado directamente con la transportadora o mediante un acuerdo previo con nuestro equipo. Si tienes alguna preferencia de transportadora o método de entrega, por favor háznoslo saber durante la coordinación."

        currency:
            title: "Moneda"
            body: "Todos los valores están expresados en {currency}. Si tu carrito contiene productos en diferentes monedas, deberás realizar pedidos separados para cada moneda."

        questions:
            title: "¿Dudas?"
            body: "Si tienes preguntas sobre el proceso de envío, tiempos de entrega o cualquier otro aspecto de tu compra, no dudes en contactarnos. Estamos aquí para ayudarte a tener la mejor experiencia posible."

        place_order: "Realizar pedido"

en-US:
    shipping:
        title: "Shipping to be arranged"
        body: "The shipping cost and method are not included in the total shown above. Once you place your order, our team will contact you to coordinate delivery and determine the exact shipping cost based on your location and carrier availability."

        how:
            title: "How does it work?"
            body: "After completing your purchase, you will receive a confirmation and we will then contact you via WhatsApp, email, or phone call to arrange the shipping details. The shipping cost may vary depending on the city, weight, and volume of the purchased products."

        important:
            title: "Important"
            body: "The shipping payment is made independently from the value of the products and can be managed directly with the carrier or through a prior agreement with our team. If you have a preferred carrier or delivery method, please let us know during the coordination process."

        currency:
            title: "Currency"
            body: "All values are expressed in {currency}. If your cart contains products in different currencies, you must place separate orders for each currency."

        questions:
            title: "Questions?"
            body: "If you have any questions about the shipping process, delivery times, or any other aspect of your purchase, please do not hesitate to contact us. We are here to help you have the best possible experience."

        place_order: "Place Order"
</i18n>
