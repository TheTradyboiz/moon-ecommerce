<script setup lang="ts">
    interface Props {
        group: Components.GenericDropdown.Item[];
    }

    defineProps<Props>();
</script>

<template>
    <ContextMenuGroup>
        <template v-for="item in group" :key="item.label">
            <template v-if="item.sub">
                <ContextMenuSub>
                    <ContextMenuSubTrigger :disabled="item.disabled">
                        <GenericDropdownItemContent :item="item" />
                    </ContextMenuSubTrigger>
                    <ContextMenuSubContent class="w-48">
                        <template
                            v-for="(_group, index) in item.sub"
                            :key="_group"
                        >
                            <GenericContextMenuContent :group="_group" />
                            <ContextMenuSeparator
                                v-if="index < item.sub.length - 1"
                            />
                        </template>
                    </ContextMenuSubContent>
                </ContextMenuSub>
            </template>
            <template v-else>
                <ContextMenuItem
                    :disabled="item.disabled"
                    :as-child="!!item.to"
                    @click="item.action"
                >
                    <GenericDropdownItemContent :item="item" />
                </ContextMenuItem>
            </template>
        </template>
    </ContextMenuGroup>
</template>
