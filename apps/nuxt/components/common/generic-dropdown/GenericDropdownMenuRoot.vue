<script setup lang="ts">
    import type { DropdownMenuContentProps } from "reka-ui";

    interface Props {
        items: Components.GenericDropdown.Item[][];
        contentProps?: DropdownMenuContentProps;
    }

    const props = withDefaults(defineProps<Props>(), {
        contentProps: undefined,
    });

    const { items, contentProps } = props;

    function filterDropdownItems(
        items: Components.GenericDropdown.Item[][],
    ): Components.GenericDropdown.Item[][] {
        return items
            .map((group) =>
                group.filter((item) => {
                    if (item.hidden) return false;

                    if (item.sub) item.sub = filterDropdownItems(item.sub);

                    return true;
                }),
            )
            .filter((group) => group.length > 0);
    }

    const dropdownItems = computed(() => filterDropdownItems(items));
</script>

<template>
    <DropdownMenu>
        <DropdownMenuTrigger as-child>
            <slot name="trigger" />
        </DropdownMenuTrigger>
        <DropdownMenuContent class="w-56" v-bind="contentProps">
            <template
                v-for="(group, index) in dropdownItems"
                :key="group.length.toString(32)"
            >
                <GenericDropdownContent :group="group" :index="index" />
                <DropdownMenuSeparator
                    v-if="index < dropdownItems.length - 1"
                />
            </template>
        </DropdownMenuContent>
    </DropdownMenu>
</template>
