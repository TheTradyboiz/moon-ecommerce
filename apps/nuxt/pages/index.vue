<script setup lang="ts">
    import {
        ArrowRight,
        Zap,
        Truck,
        Shield,
        RefreshCw,
        ChevronRight,
        Users,
        ShoppingBag,
        Award,
    } from "lucide-vue-next";

    definePageMeta({
        title: "pages.home.title",
        breadcrumb: {
            type: "item",
            label: "pages.home.title",
        },
    });

    const { $broadcast } = useNuxtApp();
    const { on } = useRouteError();

    const popularCategories = [
        {
            name: "Moda",
            count: "2,500+ productos",
            color: "from-pink-500 to-rose-500",
        },
        {
            name: "Tecnología",
            count: "1,200+ productos",
            color: "from-blue-500 to-cyan-500",
        },
        {
            name: "Hogar",
            count: "3,100+ productos",
            color: "from-green-500 to-emerald-500",
        },
        {
            name: "Deportes",
            count: "800+ productos",
            color: "from-orange-500 to-red-500",
        },
    ];

    onMounted(() => {
        $broadcast.on(
            "message",
            () => {
                console.log("Button was clicked on other page");
            },
            { autoCleanup: true },
        );

        on("not_enough_permissions", () => {
            toast.warning("Not Enough Permissions");
        });
    });
</script>

<template>
    <div>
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
                                encuentra todo lo que necesitas en un solo
                                lugar.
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

        <Separator />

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
                            <h3 class="font-semibold mb-2">
                                Devoluciones Fáciles
                            </h3>
                            <p class="text-gray-600 text-sm">
                                30 días para devolver cualquier producto.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>

        <Separator />

        <section class="py-20">
            <div class="container px-4">
                <div class="text-center mb-12">
                    <h2 class="text-3xl md:text-4xl font-bold mb-4">
                        Categorías Populares
                    </h2>
                    <p class="text-gray-600 max-w-2xl mx-auto">
                        Descubre nuestras categorías más vendidas y encuentra
                        exactamente lo que buscas
                    </p>
                </div>

                <div class="flex flex-wrap gap-6">
                    <Card
                        v-for="category in popularCategories"
                        :key="category.name"
                        class="group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden relative flex justify-end h-32 grow"
                    >
                        <div
                            :class="`absolute inset-0 bg-gradient-to-t ${category.color} opacity-60`"
                        />
                        <ChevronRight
                            class="absolute top-4 right-4 h-5 w-5 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                        />

                        <div class="text-white px-4">
                            <h3 class="text-xl opacity-90 font-bold">
                                {{ category.name }}
                            </h3>
                            <p class="text-sm opacity-90">
                                {{ category.count }}
                            </p>
                        </div>
                    </Card>
                </div>
            </div>
        </section>

        <Separator />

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

        <Separator />

        <section
            class="py-20 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600"
        >
            <div class="container px-4 text-center">
                <div class="max-w-2xl mx-auto space-y-6">
                    <h2 class="text-3xl md:text-4xl font-bold text-white">
                        Mantente al día con las últimas ofertas
                    </h2>
                    <p class="text-purple-100 text-lg">
                        Suscríbete a nuestro newsletter y recibe descuentos
                        exclusivos, nuevos productos y ofertas especiales.
                    </p>
                    <div
                        class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto"
                    >
                        <Input
                            placeholder="Tu email aquí..."
                            class="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                        />
                        <Button
                            class="bg-white text-purple-600 hover:bg-gray-100"
                            >Suscribirse</Button
                        >
                    </div>
                    <p class="text-xs text-purple-200">
                        No spam. Puedes cancelar en cualquier momento.
                    </p>
                </div>
            </div>
        </section>

        <footer class="py-16">
            <div class="container px-4">
                <div class="grid md:grid-cols-4 gap-8">
                    <div class="space-y-4">
                        <Link href="/" class="flex items-center space-x-2">
                            <div
                                class="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center"
                            >
                                <ShoppingBag class="h-4 w-4 text-white" />
                            </div>
                            <span class="font-bold text-xl">ShopFlow</span>
                        </Link>
                        <p class="text-gray-400 text-sm">
                            Tu destino para productos de calidad. Descubre,
                            compra y disfruta de la mejor experiencia de compra
                            online.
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
    </div>
</template>
