<script setup lang="ts">
    import { Truck, Shield, RefreshCw } from "lucide-vue-next";

    const { t } = useI18n({ useScope: "local" });

    const features: Components.Home.Feature[] = [
        {
            icon: Truck,
            title: "features.shipping.title",
            description: "features.shipping.description",
            bg: "bg-green-100",
            iconColor: "text-green-600",
        },
        {
            icon: Shield,
            title: "features.secure.title",
            description: "features.secure.description",
            bg: "bg-blue-100",
            iconColor: "text-blue-600",
        },
        {
            icon: RefreshCw,
            title: "features.returns.title",
            description: "features.returns.description",
            bg: "bg-purple-100",
            iconColor: "text-purple-600",
        },
    ];
</script>

<template>
    <section class="py-16">
        <div class="container px-4">
            <div class="flex flex-wrap gap-8">
                <Card
                    v-for="(feature, idx) in features"
                    :key="idx"
                    class="shadow-lg hover:shadow-xl transition-shadow grow"
                >
                    <CardContent class="p-6 text-center">
                        <div
                            class="h-12 w-12 rounded-lg flex items-center justify-center mx-auto mb-4"
                            :class="feature.bg"
                        >
                            <component
                                :is="feature.icon"
                                class="h-6 w-6"
                                :class="feature.iconColor"
                            />
                        </div>
                        <h3 class="font-semibold mb-2">
                            {{ t(feature.title) }}
                        </h3>
                        <p class="text-gray-600 text-sm dark:text-gray-400">
                            {{ t(feature.description) }}
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    </section>
</template>

<i18n lang="yaml">
es-ES:
    features:
        shipping:
            title: "Envio Gratis"
            description: "En pedidos superiores a $50. Entrega rápida y segura."

        secure:
            title: "Compra Segura"
            description: "Protección total en todas tus transacciones."

        returns:
            title: "Devoluciones Faciles"
            description: "30 dias para devolver cualquier producto"

en-US:
    features:
        shipping:
            title: "Free Shipping"
            description: "On orders over $50. Fast and secure delivery."

        secure:
            title: "Secure Purchase"
            description: "Total protection on all your transactions"

        returns:
            title: "Easy Returns"
            description: "30 days to return any product"
</i18n>
