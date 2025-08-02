<script setup lang="ts">
    import type { ContextMenuContentProps } from "reka-ui";

    interface Props {
        items: Components.GenericDropdown.Item[][];
        contentProps?: ContextMenuContentProps;
    }

    const props = withDefaults(defineProps<Props>(), {
        contentProps: undefined,
    });

    function filterContextMenuItems(
        items: Components.GenericDropdown.Item[][],
    ): Components.GenericDropdown.Item[][] {
        return items
            .map((group) =>
                group.filter((item) => {
                    if (item.hidden) return false;

                    if (item.sub) item.sub = filterContextMenuItems(item.sub);

                    return true;
                }),
            )
            .filter((group) => group.length > 0);
    }

    const contextMenuItems = computed(() =>
        filterContextMenuItems(props.items),
    );
</script>

<template>
    <ContextMenu>
        <ContextMenuTrigger as-child>
            <slot name="trigger" />
        </ContextMenuTrigger>
        <ContextMenuContent class="w-56" v-bind="contentProps">
            <template
                v-for="(group, index) in contextMenuItems"
                :key="group.length.toString(32)"
            >
                <GenericContextMenuContent :group="group" :index="index" />
                <ContextMenuSeparator
                    v-if="index < contextMenuItems.length - 1"
                />
            </template>
        </ContextMenuContent>
    </ContextMenu>
</template>
