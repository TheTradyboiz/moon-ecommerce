<script setup lang="ts">
    interface Props {
        items: Components.SidebarGenerate.SidebarContentItem[];
    }

    defineProps<Props>();
</script>

<template>
    <SidebarMenu>
        <SidebarMenuItem v-for="item in items" :key="item.label">
            <template v-if="item.type === 'link'">
                <SidebarMenuButton
                    as-child
                    :tooltip="
                        $t(
                            item.tooltip,
                            {},
                            { missingWarn: false, fallbackWarn: false },
                        )
                    "
                >
                    <NuxtLink :to="$localeRoute({ path: item.to })">
                        <component :is="item.icon" />
                        <span>{{
                            $t(
                                item.label,
                                {},
                                { missingWarn: false, fallbackWarn: false },
                            )
                        }}</span>
                    </NuxtLink>
                </SidebarMenuButton>
            </template>

            <template v-if="item.type === 'button'">
                <SidebarMenuButton
                    as-child
                    :tooltip="
                        $t(
                            item.tooltip,
                            {},
                            { missingWarn: false, fallbackWarn: false },
                        )
                    "
                >
                    <div @click="item.action">
                        <component :is="item.icon" />
                        <span>{{
                            $t(
                                item.label,
                                {},
                                { missingWarn: false, fallbackWarn: false },
                            )
                        }}</span>
                    </div>
                </SidebarMenuButton>
            </template>

            <template v-if="item.type === 'dropdown'">
                <GenericDropdownMenuRoot :items="item.subItems">
                    <template #trigger>
                        <SidebarMenuButton>
                            {{
                                $t(
                                    item.label,
                                    {},
                                    { missingWarn: false, fallbackWarn: false },
                                )
                            }}
                            <component :is="item.icon" class="ml-auto" />
                        </SidebarMenuButton>
                    </template>
                </GenericDropdownMenuRoot>
            </template>
        </SidebarMenuItem>
    </SidebarMenu>
</template>
