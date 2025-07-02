<script setup lang="ts">
    import { Share2 } from "lucide-vue-next";
    import { z } from "zod";

    const { $localeRoute } = useNuxtApp();

    const route = useRoute();
    const id = z.coerce.number().parse(route.params.id.toString());

    await $fetch("/api/data/collections/exists", {
        method: "GET",
        query: {
            id,
        },
        onResponseError() {
            navigateTo($localeRoute({ path: "/" }));
            return;
        },
    });

    const { collection, localizedData, products, productMeta, loadPage } =
        useCollection(id);
    const breadcrumbs = useBreadcrumb();
    const injection = useInjectionKeys();

    injection.put("collection:id", id);

    function handleShare() {
        navigator.clipboard
            .writeText(window.location.toString())
            .then(() => toast.success("Copied to clipboard"))
            .catch(() => toast.error("Could not copy to clipboard"));
    }

    onMounted(() => {
        watch(
            () => localizedData.value,
            () => {
                if (!localizedData.value?.name) return;

                breadcrumbs.push({
                    type: "item",
                    label: localizedData.value.name,
                    href: route.path,
                    parent: {
                        type: "link",
                    },
                });
            },
            { immediate: true, once: true },
        );
    });
</script>

<template>
    <div v-if="collection?.data">
        <Head>
            <Title v-if="localizedData">{{ localizedData.name }}</Title>
        </Head>

        <CollectionsDetailHero />

        <ClientOnly>
            <section class="py-8 bg-white border-y">
                <div class="container px-4">
                    <div
                        class="flex flex-col md:flex-row justify-end items-center space-y-4 md:space-y-0"
                    >
                        <div class="flex items-center space-x-2">
                            <Button variant="outline" @click="handleShare">
                                <Share2 class="mr-2 h-4 w-4" />
                                Compartir
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </ClientOnly>

        <PaginationRoot
            :items="products"
            index="id"
            :meta="{
                pageSize: productMeta?.pageSize,
                totalPages: productMeta?.totalPages,
            }"
            @load-page="loadPage"
        >
            <template #item="{ id: productId }">
                <div>
                    {{ productId }}
                </div>
            </template>
        </PaginationRoot>
    </div>
</template>
