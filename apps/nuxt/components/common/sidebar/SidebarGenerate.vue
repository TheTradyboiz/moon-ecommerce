<script setup lang="ts">
    import { ChevronDown } from "lucide-vue-next";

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
        <template v-else>
            <Collapsible default-open class="group/collapsible">
                <SidebarGroup>
                    <SidebarGroupLabel as-child>
                        <CollapsibleTrigger>
                            {{ $t(group.groupName || "") }}
                            <ChevronDown
                                class="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-180"
                            />
                        </CollapsibleTrigger>
                    </SidebarGroupLabel>
                    <CollapsibleContent>
                        <SidebarGenerateGroupContent :items="group.items" />
                    </CollapsibleContent>
                </SidebarGroup>
            </Collapsible>
        </template>
    </template>
</template>
