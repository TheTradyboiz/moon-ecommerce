<script setup lang="ts">
    import { Share2 } from "lucide-vue-next";
    import { z } from "zod";

    const { $localeRoute } = useNuxtApp();
    const { t } = useI18n({ useScope: "local" });

    const route = useRoute();
    const id = z.coerce.number().parse(route.params.id?.toString());

    useSetI18nParams()({
        "en-US": { id },
        "es-ES": { id },
    });

    await $fetch("/api/data/collections/exists", {
        method: "GET",
        query: {
            id,
        },
        onResponseError() {
            navigateTo(
                $localeRoute({
                    path: "/",
                    query: {
                        error: "unauthorized" satisfies ServerResponse.ErrorType,
                    },
                }),
            );
            return;
        },
    });

    const { collection, localizedData, parsedProducts, productMeta, loadPage } =
        useCollection(id, 12);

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

        <ModelsCollectionsDetailHero />

        <section class="py-8 border-y">
            <div class="container px-4">
                <div
                    class="flex flex-col md:flex-row justify-end items-center space-y-4 md:space-y-0"
                >
                    <div class="flex items-center space-x-2">
                        <Button variant="outline" @click="handleShare">
                            <Share2 class="mr-2 h-4 w-4" />
                            {{ t("share") }}
                        </Button>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-16">
            <div class="px-4">
                <div
                    class="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0"
                >
                    <h2 class="text-2xl font-bold">
                        {{ t("products_title") }}
                    </h2>
                </div>

                <!-- TODO refactor: could use a single reference (using just products, instead of parsedProducts) see /orders/index.vue -->
                <PaginationRoot
                    :items="parsedProducts"
                    index="id"
                    :meta="{
                        pageSize: productMeta?.pageSize,
                        totalPages: productMeta?.totalPages,
                    }"
                    class="flex flex-wrap gap-6"
                    @load-page="loadPage"
                >
                    <template #item="{ $item }">
                        <ModelsProductsCard :product="$item" />
                    </template>
                </PaginationRoot>
            </div>
        </section>
    </div>
</template>

<i18n lang="yaml">
en-US:
    share: "Share"
    products_title: "Collection Products"

es-ES:
    share: "Compartir"
    products_title: "Productos de la Collecion"
</i18n>
