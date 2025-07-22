<script setup lang="ts">
    import { Filter } from "lucide-vue-next";

    const store = useOrderFiltersStore();
</script>

<template>
    <Popover>
        <PopoverTrigger as-child>
            <Button variant="outline">
                <Filter class="mr-2 size-4" />
                Filtros
            </Button>
        </PopoverTrigger>
        <PopoverContent align="end" class="space-y-2 w-42">
            <div class="flex items-center space-x-2">
                <Checkbox
                    id="byId"
                    :model-value="store.byId"
                    @update:model-value="(value) => (store.byId = !!value)"
                />
                <label
                    for="byId"
                    class="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                    By Id
                </label>
            </div>
            <div class="flex items-center space-x-2">
                <Checkbox
                    id="byTranslations"
                    :model-value="store.byTranslation"
                    @update:model-value="
                        (value) => (store.byTranslation = !!value)
                    "
                />
                <label
                    for="byTranslations"
                    class="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                    By Name
                </label>
            </div>
            <div class="flex items-center space-x-2">
                <Checkbox
                    id="byStatus"
                    :model-value="store.byStatus"
                    @update:model-value="(value) => (store.byStatus = !!value)"
                />
                <label
                    for="byStatus"
                    class="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                    By Status
                </label>
            </div>
        </PopoverContent>
    </Popover>
</template>
