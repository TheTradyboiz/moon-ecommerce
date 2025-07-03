<script setup lang="ts">
    import { Share2, ShoppingBag } from "lucide-vue-next";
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

    const {
        collection,
        localizedData,
        localizedProducts,
        productMeta,
        loadPage,
    } = useCollection(id, 12);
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
            <section class="py-8 border-y">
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

        <section class="py-16">
            <div class="px-4">
                <div
                    class="flex flex-col md:flex-row justify-between items-center mb-8 space-y-4 md:space-y-0"
                >
                    <h2 class="text-2xl font-bold">
                        Productos de la Colección
                    </h2>
                </div>

                <PaginationRoot
                    :items="localizedProducts"
                    index="id"
                    :meta="{
                        pageSize: productMeta?.pageSize,
                        totalPages: productMeta?.totalPages,
                    }"
                    class="flex flex-wrap gap-6"
                    @load-page="loadPage"
                >
                    <template #item="{ $item }">
                        <Card
                            class="grow pt-0 group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                        >
                            <div class="relative overflow-hidden">
                                <NuxtImg
                                    :src="$item.mainImage.image"
                                    width="400"
                                    height="400"
                                    class="w-full h-64 object-cover rounded-t-lg"
                                />

                                <!-- TAGS HERE -->
                            </div>

                            <CardContent class="p-4">
                                <h3
                                    class="font-semibold mb-2 group-hover:text-purple-600 transition-colors"
                                >
                                    {{ $item.translations.name }}
                                </h3>

                                <StarRatings
                                    :average="$item.rating.average"
                                    :count="$item.rating.count"
                                />

                                <div
                                    className="flex items-center justify-between"
                                >
                                    <div
                                        className="flex items-center space-x-2"
                                    >
                                        <template
                                            v-if="$item.discount.value !== 0"
                                        >
                                            <span class="font-bold text-lg">
                                                {{
                                                    $item.fullPrice
                                                        .multiply(
                                                            1 -
                                                                $item.discount
                                                                    .value,
                                                        )
                                                        .format()
                                                }}
                                            </span>
                                            <span
                                                class="text-sm text-gray-500 line-through"
                                            >
                                                {{ $item.fullPrice.format() }}
                                            </span>
                                        </template>

                                        <template v-else>
                                            <span class="font-semibold text-lg">
                                                {{ $item.fullPrice.format() }}
                                            </span>
                                        </template>
                                    </div>
                                    <Button
                                        size="sm"
                                        class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                                    >
                                        <ShoppingBag class="h-3 w-3" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </template>
                </PaginationRoot>
            </div>
        </section>
    </div>
</template>
