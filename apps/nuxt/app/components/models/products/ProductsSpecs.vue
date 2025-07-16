<script setup lang="ts">
    interface Props {
        specs: Models.Product.Specs.Union[];
    }

    defineProps<Props>();
</script>

<template>
    <div class="space-y-8">
        <template v-for="spec in specs" :key="`${spec.label}-${spec.type}`">
            <ModelsProductsSpecsSection
                v-if="spec.type === 'section'"
                :specs="spec"
            />

            <ModelsProductsSpecsList
                v-if="spec.type === 'list'"
                :specs="spec"
            />

            <ModelsProductsSpecsTable
                v-if="spec.type === 'table'"
                :specs="spec"
            />

            <ModelsProductsSpecsChart
                v-if="spec.type === 'chart'"
                :specs="spec"
            />
        </template>
    </div>
</template>
