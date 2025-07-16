<script setup lang="ts">
    import { ShoppingBag } from "lucide-vue-next";
</script>

<template>
    <footer class="py-16">
        <div class="container px-4">
            <div class="grid md:grid-cols-4 gap-8">
                <div class="space-y-4">
                    <NuxtLink href="/" class="flex items-center space-x-2">
                        <div
                            class="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center"
                        >
                            <ShoppingBag class="h-4 w-4 text-white" />
                        </div>
                        <span class="font-bold text-xl">ShopFlow</span>
                    </NuxtLink>
                    <p class="text-gray-400 text-sm">
                        Tu destino para productos de calidad. Descubre, compra y
                        disfruta de la mejor experiencia de compra online.
                    </p>
                </div>

                <div>
                    <h3 class="font-semibold mb-4">Productos</h3>
                    <ul class="space-y-2 text-sm text-gray-400">
                        <!-- <li>
                                <Link
                                    href="/categories"
                                    class="hover:text-white transition-colors"
                                >
                                    Categorías
                                </Link>
                            </li> -->
                    </ul>
                </div>
            </div>

            <div
                class="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
            >
                <p class="text-gray-400 text-sm">
                    © 2024 ShopFlow. Todos los derechos reservados.
                </p>
                <div class="flex space-x-6 mt-4 md:mt-0">
                    <NuxtLink
                        href="#"
                        class="text-gray-400 hover:text-gray-700 transition-colors duration-200"
                    >
                        Facebook
                    </NuxtLink>
                    <NuxtLink
                        href="#"
                        class="text-gray-400 hover:text-gray-700 transition-colors duration-200"
                    >
                        Twitter
                    </NuxtLink>
                    <NuxtLink
                        href="#"
                        class="text-gray-400 hover:text-gray-700 transition-colors duration-200"
                    >
                        Instagram
                    </NuxtLink>
                </div>
            </div>
        </div>
    </footer>
</template>
