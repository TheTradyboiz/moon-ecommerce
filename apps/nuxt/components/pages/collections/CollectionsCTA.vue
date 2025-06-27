<script setup lang="ts">
    import { ShoppingBag } from "lucide-vue-next";
</script>

<template>
    <section
        class="py-20 bg-gradient-to-b from-purple-600 to-blue-600 rounded-lg"
    >
        <div class="container mx-auto px-4 text-center">
            <div class="max-w-3xl mx-auto space-y-6">
                <h2 class="text-3xl md:text-4xl font-bold text-white">
                    ¿No encuentras lo que buscas?
                </h2>
                <p class="text-purple-100 text-lg">
                    Nuestro equipo de curadores está constantemente creando
                    nuevas colecciones. Suscríbete para ser el primero en
                    descubrir las próximas experiencias únicas.
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        size="lg"
                        class="bg-white text-purple-600 hover:bg-gray-100 cursor-pointer"
                        as-child
                    >
                        <NuxtLink>
                            <ShoppingBag class="mr-2 h-4 w-4" />
                            Explorar Todos los Productos
                        </NuxtLink>
                    </Button>
                </div>
            </div>
        </div>
    </section>
</template>
