<script setup lang="ts">
    interface Props {
        group: Components.GenericDropdown.Item[];
    }

    defineProps<Props>();
</script>

<template>
    <DropdownMenuGroup>
        <template v-for="item in group" :key="item.label">
            <template v-if="item.sub">
                <DropdownMenuSub>
                    <DropdownMenuSubTrigger :disabled="item.disabled">
                        <GenericDropdownItemContent :item="item" />
                    </DropdownMenuSubTrigger>
                    <DropdownMenuPortal>
                        <DropdownMenuSubContent class="w-48">
                            <template
                                v-for="(_group, index) in item.sub"
                                :key="_group"
                            >
                                <GenericDropdownContent :group="_group" />
                                <DropdownMenuSeparator
                                    v-if="index < item.sub.length - 1"
                                />
                            </template>
                        </DropdownMenuSubContent>
                    </DropdownMenuPortal>
                </DropdownMenuSub>
            </template>
            <template v-else>
                <DropdownMenuItem
                    :disabled="item.disabled"
                    :as-child="!!item.to"
                    @click="item.action"
                >
                    <GenericDropdownItemContent :item="item" />
                </DropdownMenuItem>
            </template>
        </template>
    </DropdownMenuGroup>
</template>
