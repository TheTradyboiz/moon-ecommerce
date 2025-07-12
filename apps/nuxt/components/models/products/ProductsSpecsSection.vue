<script setup lang="ts">
    interface Props {
        specs: Models.Product.Specs.Section;
    }

    defineProps<Props>();
</script>

<template>
    <div class="prose max-w-none">
        <h3 class="text-2xl font-bold mb-4">
            {{ specs.title }}
        </h3>
        <p v-if="specs.description" class="text-gray-600 leading-relaxed">
            {{ specs.description }}
        </p>

        <div
            class="px-6 py-4 border rounded-md shadow-md grid grid-cols-1 md:grid-cols-2 gap-4"
        >
            <div
                v-for="[key, value] in Object.entries(specs.data)"
                :key="key"
                class="flex justify-between py-2 border-b"
            >
                <span class="font-medium">{{ key }}:</span>
                <span class="text-gray-600 dark:text-gray-300">{{
                    value
                }}</span>
            </div>
        </div>
    </div>
</template>
