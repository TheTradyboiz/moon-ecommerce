<script setup lang="ts">
    import type { AsyncDataRequestStatus } from "#app";

    interface Props {
        status: MaybeRefOrGetter<AsyncDataRequestStatus>;
    }

    defineProps<Props>();
</script>

<template>
    <template v-if="status === 'pending'">
        <slot name="pending" />
    </template>
    <template v-if="status === 'success'">
        <slot name="default" />
    </template>
    <template v-if="status === 'error'">
        <slot name="error" />
    </template>
</template>
