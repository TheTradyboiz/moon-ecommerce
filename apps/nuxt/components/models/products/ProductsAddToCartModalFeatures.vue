<script setup lang="ts">
    const { features } = useHomeFeatures();
</script>

<template>
    <div class="grid grid-cols-3 gap-4 py-4 border-y">
        <div
            v-for="feature in features"
            :key="feature.title"
            class="text-center space-y-2"
        >
            <div
                class="size-8 rounded-full flex items-center justify-center mx-auto"
                :class="feature.bg"
            >
                <component
                    :is="feature.icon"
                    class="size-4"
                    :class="feature.iconColor"
                />
            </div>
            <div class="text-xs text-gray-600 dark:text-gray-400">
                {{ $t(feature.title) }}
            </div>
        </div>
    </div>
</template>
