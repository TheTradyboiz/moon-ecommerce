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

    const { tabs, activeTab, setActiveTab, component } = useTabs([
        {
            meta: {
                label: "Home",
                value: "pages.home.title",
                actomic: false,
            },
            component: "Input",
        },
    ]);
</script>

<template>
    <section class="w-full">
        <Tabs :model-value="activeTab!.meta.value">
            <TabsList>
                <TabsTrigger
                    v-for="{ meta } in tabs"
                    :key="meta.value"
                    :value="meta.value"
                    class="flex-1"
                    @click="setActiveTab(meta.value)"
                >
                    {{ $t(meta.label) }}
                </TabsTrigger>
            </TabsList>
            <TabsContent :value="activeTab!.meta.value">
                <component :is="component" />
            </TabsContent>
        </Tabs>
    </section>
</template>
