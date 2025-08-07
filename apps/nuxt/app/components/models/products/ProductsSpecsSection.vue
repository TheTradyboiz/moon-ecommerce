<script setup lang="ts">
    interface Props {
        specs: Models.Product.Specs.Section;
    }

    defineProps<Props>();
</script>

<template>
    <div class="space-y-3">
        <h4 class="font-semibold text-lg text-purple-600">
            {{ specs.title }}
        </h4>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div
                v-for="[key, value] in Object.entries(specs.data)"
                :key="key"
                class="flex justify-between py-2 px-3 bg-gray-50 rounded-lg"
            >
                <span class="font-medium text-gray-700">{{ key }}:</span>
                <span class="text-gray-900">{{ value }}</span>
            </div>
        </div>

        <p
            v-if="specs.description"
            class="text-sm text-gray-600 leading-relaxed"
        >
            {{ specs.description }}
        </p>
    </div>
</template>
