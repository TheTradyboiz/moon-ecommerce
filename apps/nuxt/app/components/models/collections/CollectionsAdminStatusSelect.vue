<script setup lang="ts">
    const { t } = useI18n();

    const selectedStatus = defineModel<Models.Collection.Status>();

    const statusRecord = computed<Record<Models.Collection.Status, string>>(
        () => ({
            active: t("models.collections.status.active"),
            inactive: t("models.collections.status.inactive"),
            soon: t("models.collections.status.soon"),
        }),
    );
</script>

<template>
    <div class="space-y-2">
        <Label>Estado de la Coleccion</Label>
        <Select v-model="selectedStatus">
            <SelectTrigger class="w-full">
                <SelectValue />
            </SelectTrigger>
            <SelectContent>
                <SelectItem
                    v-for="(label, status) in statusRecord"
                    :key="status"
                    :value="status"
                >
                    {{ label }}
                </SelectItem>
            </SelectContent>
        </Select>
    </div>
</template>
