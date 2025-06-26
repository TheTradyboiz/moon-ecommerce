<script setup lang="ts">
    import {
        Sparkles,
        ArrowRight,
        ChevronsLeft,
        ChevronsRight,
    } from "lucide-vue-next";

    definePageMeta({
        title: "pages.collections.title",
        breadcrumb: {
            type: "item",
            label: "pages.collections.title",
            parent: {
                type: "link",
            },
        },
    });

    const { featuredCollections } = useCollections();
</script>

<template>
    <div class="">
        <section
            class="relative overflow-hidden py-20 bg-gradient-to-r from-purple-600/5 to-blue-600/5 rounded-lg"
        >
            <div class="container relative px-4">
                <div class="text-center max-w-4xl mx-auto space-y-6">
                    <Badge
                        class="bg-purple-100 text-purple-700 hover:bg-purple-200 mb-4"
                    >
                        <Sparkles class="size-3 mr-1" />
                        Colleciones Exclusivas
                    </Badge>
                    <h1 class="text-4xl md:text-6xl font-bold tracking-tight">
                        Descubre Nuestras
                        <span
                            class="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
                            >Colleciones Unicas</span
                        >
                    </h1>
                </div>
            </div>
        </section>

        <section class="py-8">
            <div class="container mx-auto px-4">
                <div class="space-y-8">
                    <div
                        v-for="(collection, index) in featuredCollections"
                        :key="collection.id"
                        class="w-full border shadow-lg hover:shadow-2xl transition-all duration-500 grid grid-cols-1 sm:grid-cols-2 rounded-lg aspect-video"
                    >
                        <Carousel
                            v-slot="{ scrollNext, scrollPrev }"
                            class="relative group"
                            :opts="{ loop: true }"
                            :class="{ 'lg:order-2': index % 2 === 1 }"
                        >
                            <CarouselContent>
                                <CarouselItem v-if="collection.mainImage">
                                    <NuxtImg
                                        :src="collection.mainImage.image.image"
                                        class="w-full object-contain"
                                    />
                                </CarouselItem>
                                <CarouselItem
                                    v-for="{ image } in collection.images"
                                    :key="image.id"
                                    class="rounded-t-lg"
                                >
                                    <NuxtImg
                                        :src="image.image"
                                        class="w-full h-full object-cover rounded-t-lg sm:rounded-t-none sm:rounded-l-lg sm:rounded-r-none"
                                        :class="{
                                            'lg:rounded-l-none lg:rounded-r-lg': index % 2 === 1,
                                        }"
                                    />
                                </CarouselItem>
                            </CarouselContent>

                            <div class="absolute top-6 right-6">
                                <Badge class="border-0 text-white">
                                    {{
                                        new Date(
                                            collection.createdAt,
                                        ).toDateString()
                                    }}
                                </Badge>
                            </div>

                            <div class="absolute left-6 bottom-6">
                                <Badge>
                                    {{ collection.productCount }} Productos
                                </Badge>
                            </div>

                            <div
                                class="absolute bottom-6 right-6 space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                            >
                                <Button
                                    variant="outline"
                                    size="icon"
                                    @click="scrollPrev"
                                >
                                    <ChevronsLeft class="size-4" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    @click="scrollNext"
                                >
                                    <ChevronsRight class="size-4" />
                                </Button>
                            </div>
                        </Carousel>

                        <div
                            class="grow flex items-center justify-center flex-col px-6 py-8 lg:p-12"
                            :class="{ 'lg:order-1': index % 2 === 1 }"
                        >
                            <div class="space-y-6 w-full">
                                <div>
                                    <h2
                                        class="text-3xl lg:text-4xl font-bold mb-2"
                                    >
                                        {{ collection.translations.name }}
                                    </h2>
                                    <p
                                        class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-6"
                                    >
                                        {{ collection.translations.description }}
                                    </p>
                                </div>

                                <div>
                                    <Button
                                        class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                                        as-child
                                    >
                                        <NuxtLink>
                                            Explorar Colección
                                            <ArrowRight class="ml-2 h-4 w-4" />
                                        </NuxtLink>
                                    </Button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>
