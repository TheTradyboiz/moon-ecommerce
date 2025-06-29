<script setup lang="ts">
    interface Props {
        items: Components.SidebarGenerate.SidebarContentItem[];
    }

    defineProps<Props>();

    const { safeT } = useSafeTranslation();
</script>

<template>
    <SidebarMenu>
        <SidebarMenuItem v-for="item in items" :key="item.label">
            <template v-if="item.type === 'link'">
                <SidebarMenuButton as-child :tooltip="safeT(item.tooltip)">
                    <NuxtLink :to="$localeRoute({ path: item.to })">
                        <component :is="item.icon" />
                        <span>{{ safeT(item.label) }}</span>
                    </NuxtLink>
                </SidebarMenuButton>
            </template>

            <template v-if="item.type === 'button'">
                <SidebarMenuButton as-child :tooltip="safeT(item.tooltip)">
                    <div @click="item.action">
                        <component :is="item.icon" />
                        <span>{{ safeT(item.label) }}</span>
                    </div>
                </SidebarMenuButton>
            </template>

            <template v-if="item.type === 'dropdown'">
                <GenericDropdownMenuRoot :items="item.subItems">
                    <template #trigger>
                        <SidebarMenuButton>
                            {{ safeT(item.label) }}
                            <component :is="item.icon" class="ml-auto" />
                        </SidebarMenuButton>
                    </template>
                </GenericDropdownMenuRoot>
            </template>
        </SidebarMenuItem>
    </SidebarMenu>
</template>
