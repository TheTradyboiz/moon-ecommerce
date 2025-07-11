<script setup lang="ts">
    interface Props {
        description: Models.Product.Translation.Base["longDescription"];
    }

    defineProps<Props>();
</script>

<template>
    <div class="prose max-w-none">
        <h3 class="text-2xl font-bold mb-4">
            {{ $t("models.products.long_description") }}
        </h3>
        <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
            {{ description }}
        </p>
    </div>
</template>
