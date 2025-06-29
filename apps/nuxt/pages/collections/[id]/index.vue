<script setup lang="ts">
    import { z } from "zod";

    const route = useRoute();
    const id = z.coerce.number().parse(route.params.id.toString());

    await useCollection(id);
</script>

<template>
    <div>foo</div>
</template>
