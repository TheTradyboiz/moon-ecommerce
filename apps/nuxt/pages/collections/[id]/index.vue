<script setup lang="ts">
    import { Share2, ShoppingBag } from "lucide-vue-next";
    import { z } from "zod";

    const { $localeRoute, $eventBus } = useNuxtApp();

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

    const lastProduct = shallowRef<
        Models.Product.LocalizedCardProduct | undefined
    >();

    const breadcrumbs = useBreadcrumb();
    const injection = useInjectionKeys();

    const modal = useModal();

    injection.put("collection:id", id);

    function handleShare() {
        navigator.clipboard
            .writeText(window.location.toString())
            .then(() => toast.success("Copied to clipboard"))
            .catch(() => toast.error("Could not copy to clipboard"));
    }

    function openAddToCardModal(product: Models.Product.LocalizedCardProduct) {
        if (lastProduct.value?.id !== product.id) lastProduct.value = product;

        nextTick(() => {
            modal.loadComponent({
                loader: () =>
                    import(
                        "~/components/models/products/ProductsAddToCardModal.vue"
                    ),
                props: {
                    product,
                },
                key: "card:product",
            });

            modal.open.value = true;
        });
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

        $eventBus.on("reload:open:modal", () => {
            const stopWatcher = watch(
                () => localizedProducts.value,
                () => {
                    if (!localizedProducts.value || !lastProduct.value) return;

                    const updatedProduct = localizedProducts.value.find(
                        (product) => product.id === lastProduct.value?.id,
                    );

                    if (updatedProduct)
                        nextTick(() => {
                            openAddToCardModal(updatedProduct);
                            stopWatcher();
                        });
                },
                { flush: "post", once: true },
            );
        });
    });
</script>

<template>
    <div v-if="collection?.data">
        <Head>
            <Title v-if="localizedData">{{ localizedData.name }}</Title>
        </Head>

        <CollectionsDetailHero />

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
                            class="grow pt-0 group cursor-pointer border-0 shadow-lg hover:shadow-2xl transition-all duration-300"
                        >
                            <div class="relative overflow-hidden">
                                <NuxtImg
                                    :src="$item.mainImage.image"
                                    width="400"
                                    height="400"
                                    class="w-full h-64 object-cover rounded-t-lg"
                                />

                                <Badge
                                    v-if="$item.discount.value !== 0"
                                    variant="destructive"
                                    class="absolute bottom-2 left-2"
                                    >-
                                    {{
                                        $item.discount
                                            .multiply(100)
                                            .value.toFixed(0)
                                    }}%</Badge
                                >
                            </div>

                            <CardContent class="p-4">
                                <h3
                                    class="mb-2 flex items-center justify-between"
                                >
                                    <span
                                        class="font-semibold group-hover:text-purple-600 transition-colors"
                                    >
                                        {{ $item.translations.name }}
                                    </span>

                                    <template
                                        v-if="
                                            $item.status === 'in-stock' &&
                                            $item.quantityInInventory <= 10
                                        "
                                    >
                                        <Badge
                                            class="bg-orange-100 text-orange-700 text-xs"
                                        >
                                            ¡Últimas
                                            {{ $item.quantityInInventory }}!
                                        </Badge>
                                    </template>

                                    <template
                                        v-if="$item.status === 'out-stock'"
                                    >
                                        <Badge
                                            class="bg-red-100 text-red-700 text-xs"
                                            >Agotado</Badge
                                        >
                                    </template>

                                    <template v-if="$item.status === 'soon'">
                                        <Badge
                                            class="bg-blue-100 text-blue-700 text-xs"
                                            >Próximamente</Badge
                                        >
                                    </template>
                                </h3>

                                <StarRatings
                                    :average="$item.rating.average"
                                    :count="$item.rating.count"
                                    class="mb-2"
                                />

                                <div class="flex flex-wrap gap-1 mb-2">
                                    <Badge
                                        v-for="category in $item.categories.slice(
                                            0,
                                            2,
                                        )"
                                        :key="category.id"
                                        variant="outline"
                                        class="text-xs px-1 py-0 h-5"
                                    >
                                        {{ category.translations.name }}
                                    </Badge>

                                    <template
                                        v-if="$item.categories.length > 2"
                                    >
                                        <Badge
                                            variant="outline"
                                            class="text-xs px-1 py-0 h-5"
                                        >
                                            +{{ $item.categories.length - 2 }}
                                        </Badge>
                                    </template>
                                </div>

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

                                        <div class="font-semibold">
                                            {{ $item.currency }}
                                        </div>
                                    </div>
                                    <Button
                                        size="sm"
                                        class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 cursor-pointer"
                                        @click="openAddToCardModal($item)"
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
