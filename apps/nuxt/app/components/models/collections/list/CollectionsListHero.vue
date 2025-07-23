<script setup lang="ts">
    import { Sparkles } from "lucide-vue-next";
</script>

<template>
    <section
        class="relative overflow-hidden py-20 bg-gradient-to-r from-purple-600/5 to-blue-600/5 rounded-lg"
    >
        <div class="container relative px-4">
            <div class="text-center max-w-4xl mx-auto space-y-6">
                <Badge
                    class="bg-purple-100 text-purple-700 hover:bg-purple-200 mb-4"
                >
                    <Sparkles class="size-3 mr-1" />
                    {{ $t("models.collections.list_hero.badge.label") }}
                </Badge>
                <h1 class="text-4xl md:text-6xl font-bold tracking-tight">
                    {{ $t("models.collections.list_hero.title.main") }}
                    <span
                        class="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
                        >{{
                            $t("models.collections.list_hero.title.highlight")
                        }}</span
                    >
                </h1>
            </div>
        </div>
    </section>
</template>
