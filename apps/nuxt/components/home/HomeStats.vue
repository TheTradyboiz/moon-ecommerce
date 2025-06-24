<script setup lang="ts">
    import { Truck, Users, ShoppingBag, Award } from "lucide-vue-next";
</script>

<template>
    <section class="py-20">
        <div class="container px-4">
            <div class="flex flex-wrap gap-8 text-center">
                <div class="space-y-2 grow">
                    <div
                        class="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto"
                    >
                        <Users class="h-6 w-6 text-purple-600" />
                    </div>
                    <div class="text-3xl font-bold">50K+</div>
                    <div class="text-gray-600">Clientes Activos</div>
                </div>
                <div class="space-y-2 grow">
                    <div
                        class="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto"
                    >
                        <ShoppingBag class="h-6 w-6 text-blue-600" />
                    </div>
                    <div class="text-3xl font-bold">10K+</div>
                    <div class="text-gray-600">Productos</div>
                </div>
                <div class="space-y-2 grow">
                    <div
                        class="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto"
                    >
                        <Award class="h-6 w-6 text-green-600" />
                    </div>
                    <div class="text-3xl font-bold">99%</div>
                    <div class="text-gray-600">Satisfacción</div>
                </div>
                <div class="space-y-2 grow">
                    <div
                        class="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto"
                    >
                        <Truck class="h-6 w-6 text-orange-600" />
                    </div>
                    <div class="text-3xl font-bold">24h</div>
                    <div class="text-gray-600">Envío Express</div>
                </div>
            </div>
        </div>
    </section>
</template>
