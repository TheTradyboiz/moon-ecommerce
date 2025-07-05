<script setup lang="ts">
    const { t } = useI18n({ useScope: "local" });

    const { features } = useHomeFeatures();
</script>

<template>
    <section class="py-16">
        <div class="container px-4">
            <div class="flex flex-wrap gap-8">
                <Card
                    v-for="(feature, idx) in features"
                    :key="idx"
                    class="shadow-lg hover:shadow-xl transition-shadow grow"
                >
                    <CardContent class="p-6 text-center">
                        <div
                            class="h-12 w-12 rounded-lg flex items-center justify-center mx-auto mb-4"
                            :class="feature.bg"
                        >
                            <component
                                :is="feature.icon"
                                class="h-6 w-6"
                                :class="feature.iconColor"
                            />
                        </div>
                        <h3 class="font-semibold mb-2">
                            {{ t(feature.title) }}
                        </h3>
                        <p class="text-gray-600 text-sm dark:text-gray-400">
                            {{ t(feature.description) }}
                        </p>
                    </CardContent>
                </Card>
            </div>
        </div>
    </section>
</template>
