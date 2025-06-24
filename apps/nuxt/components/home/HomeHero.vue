<script setup lang="ts">
    import { Zap, ArrowRight } from "lucide-vue-next";
</script>

<template>
    <section class="py-20 md:py-32">
        <div class="container relative px-4">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <div class="space-y-8">
                    <div class="space-y-4">
                        <Badge
                            class="bg-purple-100 text-purple-700 hover:bg-purple-200"
                        >
                            <Zap class="h-3 w-3 mr-1" />
                            Nuevo en ShopFlow
                        </Badge>
                        <h1
                            class="text-4xl md:text-6xl font-bold tracking-tight"
                        >
                            Descubre tu
                            <span
                                class="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
                            >
                                estilo único
                            </span>
                        </h1>
                        <p class="text-xl text-gray-600 max-w-lg">
                            Explora miles de productos cuidadosamente
                            seleccionados. Desde moda hasta tecnología,
                            encuentra todo lo que necesitas en un solo lugar.
                        </p>
                    </div>

                    <div class="flex flex-col sm:flex-row gap-4">
                        <Button
                            size="lg"
                            class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                        >
                            Explorar Productos
                            <ArrowRight class="ml-2 h-4 w-4" />
                        </Button>
                        <Button variant="outline" size="lg">
                            Ver Colecciones
                        </Button>
                    </div>
                </div>

                <div class="flex items-center justify-center">
                    <NuxtImg
                        src="/placeholder.svg"
                        alt="Hero Product"
                        class="rounded-2xl shadow-2xl"
                    />
                </div>
            </div>
        </div>
    </section>
</template>
