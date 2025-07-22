<script setup lang="ts">
    // TODO: i18n
    import { ShoppingBag, ArrowRight } from "lucide-vue-next";
</script>

<template>
    <div class="h-full flex items-center justify-center">
        <div class="container px-4 py-16">
            <div class="max-w-2xl mx-auto text-center space-y-8">
                <div
                    class="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mx-auto"
                >
                    <ShoppingBag class="h-16 w-16 text-gray-400" />
                </div>
                <div class="space-y-4">
                    <h1 class="text-3xl font-bold">Tu carrito está vacío</h1>
                    <p class="text-gray-600 text-lg">
                        ¡Descubre nuestros productos increíbles y comienza a
                        llenar tu carrito!
                    </p>
                </div>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        size="lg"
                        as-child
                        class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                    >
                        <NuxtLink :to="$localeRoute({ name: 'collections' })">
                            Explorar Colecciones
                            <ArrowRight class="ml-2 h-4 w-4" />
                        </NuxtLink>
                    </Button>
                    <Button size="lg" variant="outline" as-child>
                        <NuxtLink :to="$localeRoute({ path: '/' })"
                            >Volver al Inicio</NuxtLink
                        >
                    </Button>
                </div>
            </div>
        </div>
    </div>
</template>
