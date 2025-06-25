<script setup lang="ts">
    interface Props {
        items: Components.SidebarGenerate.SidebarContent[];
    }

    defineProps<Props>();

    function filterSidebarItems(
        items: Components.SidebarGenerate.SidebarContent[],
    ) {
        return items
            .map((group) => ({
                ...group,
                items: group.items.filter((item) => !item.hidden),
            }))
            .filter((group) => group.items.length > 0);
    }
</script>

<template>
    <template
        v-for="group in filterSidebarItems(items)"
        :key="group.groupName || useId()"
    >
        <template v-if="!group.collapsible">
            <SidebarGroup>
                <SidebarGroupLabel v-if="group.groupName">
                    {{ $t(group.groupName) }}
                </SidebarGroupLabel>

                <template v-if="group.groupAction">
                    <SidebarGroupAction
                        :title="$t(group.groupAction.title)"
                        @click="group.groupAction.action"
                    >
                        <component :is="group.groupAction.icon" />
                        <span class="sr-only">{{
                            $t(group.groupAction.title)
                        }}</span>
                    </SidebarGroupAction>
                </template>

                <SidebarGroupContent>
                    <SidebarGenerateGroupContent :items="group.items" />
                </SidebarGroupContent>
            </SidebarGroup>
        </template>

        <!-- TODO: Finish this -->
        <template v-else>
            <SidebarMenu>
                <Collapsible default-ppen class="group/collapsible">
                    <SidebarMenuItem>
                        <CollapsibleTrigger as-child>
                            <SidebarMenuButton />
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                            <SidebarMenuSub>
                                <SidebarMenuSubItem />
                            </SidebarMenuSub>
                        </CollapsibleContent>
                    </SidebarMenuItem>
                </Collapsible>
            </SidebarMenu>
        </template>
    </template>
</template>
