<script setup lang="ts">
    definePageMeta({
        title: "pages.admin.title",
        breadcrumb: {
            type: "item",
            label: "pages.admin.title",
            parent: {
                type: "link",
            },
        },
        middleware: ["admin"],
    });

    const tabs = useAdminTabs();
</script>

<template>
    <section class="w-full">
        <Tabs :model-value="tabs.activeTabValue.value!">
            <TabsList>
                <TabsTrigger
                    v-for="tab in tabs.tabs.value"
                    :key="tab.meta.value"
                    :value="tab.meta.value"
                    class="flex-1"
                    @click="tabs.setActiveTab(tab.meta.value)"
                >
                    {{ $t(tab.meta.label) }}
                </TabsTrigger>
            </TabsList>
            <TabsContent :value="tabs.activeTabValue.value!">
                <component
                    :is="tabs.component.value"
                    v-bind="tabs.props.value"
                />
            </TabsContent>
        </Tabs>
    </section>
</template>
