<script setup lang="ts">
    interface Props {
        specs: Models.Product.Specs.List;
    }

    defineProps<Props>();
</script>

<template>
    <div class="space-y-3">
        <h4 class="font-semibold text-lg text-purple-600">
            {{ specs.title }}
        </h4>

        <ul>
            <li
                v-for="item in specs.data"
                :key="item"
                class="flex items-start space-x-3"
            >
                <div
                    class="size-2 bg-purple-600 rounded-full mt-2 flex-shrink-0"
                />
                <span class="text-gray-700">{{ item }}</span>
            </li>
        </ul>

        <p
            v-if="specs.description"
            class="text-sm text-gray-600 leading-relaxed"
        >
            {{ specs.description }}
        </p>
    </div>
</template>
