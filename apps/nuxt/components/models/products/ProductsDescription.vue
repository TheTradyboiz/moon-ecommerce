<script setup lang="ts">
    interface Props {
        description: Models.Product.Translation["longDescription"];
    }

    defineProps<Props>();
</script>

<template>
    <div className="prose max-w-none">
        <h3 className="text-2xl font-bold mb-4">
            {{ $t("models.products.long_description") }}
        </h3>
        <p className="text-gray-600 leading-relaxed">
            {{ description }}
        </p>
    </div>
</template>
