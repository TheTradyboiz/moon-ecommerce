<script setup lang="ts">
    import { Truck, Shield, RefreshCw } from "lucide-vue-next";
</script>

<template>
    <section class="py-16">
        <div class="container px-4">
            <div class="flex flex-wrap gap-8">
                <Card
                    class="border-0 shadow-lg hover:shadow-xl transition-shadow grow"
                >
                    <CardContent class="p-6 text-center">
                        <div
                            class="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4"
                        >
                            <Truck class="h-6 w-6 text-green-600" />
                        </div>
                        <h3 class="font-semibold mb-2">Envío Gratis</h3>
                        <p class="text-gray-600 text-sm">
                            En pedidos superiores a $50. Entrega rápida y
                            segura.
                        </p>
                    </CardContent>
                </Card>

                <Card
                    class="border-0 shadow-lg hover:shadow-xl transition-shadow grow"
                >
                    <CardContent class="p-6 text-center">
                        <div
                            class="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4"
                        >
                            <Shield class="h-6 w-6 text-blue-600" />
                        </div>
                        <h3 class="font-semibold mb-2">Compra Segura</h3>
                        <p class="text-gray-600 text-sm">
                            Protección total en todas tus transacciones.
                        </p>
                    </CardContent>
                </Card>

                <Card
                    class="border-0 shadow-lg hover:shadow-xl transition-shadow grow"
                >
                    <CardContent class="p-6 text-center">
                        <div
                            class="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4"
                        >
                            <RefreshCw class="h-6 w-6 text-purple-600" />
                        </div>
                        <h3 class="font-semibold mb-2">Devoluciones Fáciles</h3>
                        <p class="text-gray-600 text-sm">
                            30 días para devolver cualquier producto.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    </section>
</template>
