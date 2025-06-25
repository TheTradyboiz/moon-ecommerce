<script setup lang="ts">
    import { Sparkles } from "lucide-vue-next";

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

    const { localizedData } = useCollections();
</script>

<template>
    <div class="bg-gradient-to-br from-slate-50 to-white">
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
    </div>
</template>
