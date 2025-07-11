<script setup lang="ts">
    interface Props {
        specs: Models.Product.Specs.List;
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

        <ul class="space-y-2">
            <li
                v-for="item in specs.data"
                :key="item"
                class="flex items-start space-x-3"
            >
                <div class="size-2 bg-purple-600 rounded-full mt-2 shrink-0" />
                <span class="text-gray-700 dark:text-gray-300">{{ item }}</span>
            </li>
        </ul>
    </div>
</template>
