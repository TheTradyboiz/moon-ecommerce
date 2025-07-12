<script setup lang="ts">
    import { ArrowUpToLine, Share2, ZoomIn } from "lucide-vue-next";
    import { z } from "zod";

    const { $localeRoute } = useNuxtApp();
    const route = useRoute();
    const id = z.coerce.number().parse(route.params.id.toString());

    await $fetch("/api/data/products/exists", {
        method: "GET",
        query: {
            id,
        },
        onResponseError() {
            navigateTo($localeRoute({ path: "/" }));
            return;
        },
    });

    useSetI18nParams()({
        "en-US": { id },
        "es-ES": { id },
    });

    const { t } = useI18n();

    const {
        product,
        localizedData,
        localizedCategories,
        mainImage,
        allImages,
    } = useProduct({ id });
    const breadcrumbs = useBreadcrumb();
    const modal = useModal();
    const tabs = useProducTabs();
    const { safeT } = useSafeTranslation();

    const quantity = ref(1);
    const total = computed(() => {
        if (!product.value) return;

        return product.value.fullPrice
            .multiply(1 - product.value.discount.value)
            .multiply(quantity.value);
    });

    const selectedImage = useState<Models.Image.Base | undefined>();

    const stockMessage = computed(() => {
        if (!product.value) return;

        if (product.value.status === "in-stock") {
            if (product.value.quantityInInventory <= 10) {
                return t("models.products.stock_status.limited", {
                    count: product.value.quantityInInventory,
                });
            }
            return t("models.products.stock_status.available");
        }

        if (product.value.status === "out-stock") {
            return t("models.products.stock_status.unavailable");
        }

        return t("models.products.stock_status.coming_soon");
    });

    function openGalleryModal() {
        if (allImages.value?.length === 0) return;

        modal.loadComponent({
            loader: () =>
                import(
                    "~/components/common/image-gallery/ImageGalleryModal.vue"
                ),
            props: {
                images: allImages.value,
            },
            key: "image:gallery",
        });

        modal.open.value = true;
    }

    // TODO: this into a separated function with i18n
    function handleShare() {
        navigator.clipboard
            .writeText(window.location.toString())
            .then(() => toast.success("Copied to clipboard"))
            .catch(() => toast.error("Could not copy to clipboard"));
    }

    function scrollToTop() {
        window.scrollTo({ top: 0, behavior: "smooth" });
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

                tabs.addTab(
                    {
                        meta: {
                            label: "models.products.long_description",
                            value: "description",
                            actomic: false,
                        },
                        component: () =>
                            import(
                                "~/components/models/products/ProductsDescription.vue"
                            ),
                        props: {
                            description: localizedData.value.longDescription,
                        },
                    },
                    true,
                );

                if (!localizedData.value.specs?.length) return;

                localizedData.value.specs.forEach((specs) => {
                    if (specs.type === "section") {
                        tabs.addTab({
                            meta: {
                                value: useId(),
                                label: specs.label,
                                actomic: false,
                            },
                            component: () =>
                                import(
                                    "~/components/models/products/ProductsSpecsSection.vue"
                                ),
                            props: {
                                specs,
                            },
                        });

                        return;
                    }

                    if (specs.type === "list") {
                        tabs.addTab({
                            meta: {
                                value: useId(),
                                label: specs.label,
                                actomic: false,
                            },
                            component: () =>
                                import(
                                    "~/components/models/products/ProductsSpecsList.vue"
                                ),
                            props: {
                                specs,
                            },
                        });

                        return;
                    }

                    if (specs.type === "table") {
                        tabs.addTab({
                            meta: {
                                value: useId(),
                                label: specs.label,
                                actomic: false,
                            },
                            component: () =>
                                import(
                                    "~/components/models/products/ProductsSpecsTable.vue"
                                ),
                            props: {
                                specs,
                            },
                        });

                        return;
                    }

                    if (specs.type === "chart") {
                        tabs.addTab({
                            meta: {
                                value: useId(),
                                label: specs.label,
                                actomic: false,
                            },
                            component: () =>
                                import(
                                    "~/components/models/products/ProductsSpecsChart.vue"
                                ),
                            props: {
                                specs,
                            },
                        });

                        return;
                    }
                });
            },
            { immediate: true, once: true, flush: "post" },
        );
    });
</script>

<template>
    <section>
        <Head>
            <Title v-if="localizedData">{{ localizedData.name }}</Title>
        </Head>

        <section class="py-8">
            <div class="container px-4 mx-auto">
                <div class="grid lg:grid-cols-2 gap-12">
                    <div class="space-y-4">
                        <div
                            v-if="mainImage"
                            class="relative aspect-square bg-gray-100 rounded-lg overflow-hidden"
                        >
                            <NuxtImg
                                :src="selectedImage?.image || mainImage.image"
                                class="object-cover w-full h-full"
                            />

                            <Button
                                variant="outline"
                                class="absolute top-4 right-4 cursor-pointer"
                                @click="openGalleryModal"
                            >
                                <ZoomIn class="mr-2 size-4" />
                                Ampliar
                            </Button>
                        </div>

                        <div class="grid grid-cols-6 gap-2">
                            <Button
                                v-for="image in allImages"
                                :key="image.id"
                                class="p-0"
                                as-child
                                @click="selectedImage = image"
                            >
                                <NuxtImg
                                    :src="image.image"
                                    class="object-cover w-full h-full"
                                    :class="{
                                        'ring-2 ring-purple-600 opacity-100':
                                            image.id === selectedImage?.id ||
                                            (!selectedImage &&
                                                image.id === mainImage?.id),
                                        'opacity-70 hover:opacity-100':
                                            image.id !== selectedImage?.id &&
                                            (!!selectedImage ||
                                                image.id !== mainImage?.id),
                                    }"
                                />
                            </Button>
                        </div>
                    </div>

                    <div v-if="product" class="space-y-6">
                        <div class="space-y-4">
                            <div class="flex flex-wrap gap-2">
                                <Badge
                                    v-for="category in localizedCategories"
                                    :key="category.id"
                                    variant="secondary"
                                    class="bg-purple-100 text-purple-700"
                                >
                                    {{ category.translations.name }}
                                </Badge>
                            </div>

                            <h1 class="text-3xl md:text-4xl font-bold">
                                {{ localizedData?.name }}
                            </h1>

                            <StarRatings
                                :average="product.ratings.average"
                                :count="product.ratings.count"
                            />

                            <div class="flex flex-col space-y-2">
                                <template v-if="product.discount.value !== 0">
                                    <div class="flex items-center space-x-2">
                                        <span
                                            class="font-bold text-3xl text-purple-600"
                                        >
                                            {{
                                                product.fullPrice
                                                    .multiply(
                                                        1 -
                                                            product.discount
                                                                .value,
                                                    )
                                                    .format()
                                            }}
                                        </span>
                                        <div class="font-semibold">
                                            {{ product.currency }}
                                        </div>
                                    </div>
                                    <div class="flex items-center space-x-2">
                                        <span
                                            class="text-xl font-bold text-gray-500 dark:text-gray-400 line-through"
                                        >
                                            {{ product.fullPrice.format() }}
                                        </span>

                                        <Badge class="text-white bg-red-500">
                                            -
                                            {{
                                                product.discount
                                                    .multiply(100)
                                                    .value.toFixed(0)
                                            }}
                                            %
                                        </Badge>
                                    </div>
                                </template>

                                <template v-else>
                                    <div class="flex items-center space-x-2">
                                        <span
                                            class="font-bold text-3xl text-purple-600"
                                        >
                                            {{ product.fullPrice.format() }}
                                        </span>
                                        <div class="font-semibold">
                                            {{ product.currency }}
                                        </div>
                                    </div>
                                </template>
                            </div>

                            <div class="space-y-2">
                                <div
                                    class="flex items-center space-x-2"
                                    :class="{
                                        'text-green-500':
                                            product.status === 'in-stock',
                                        'text-red-500':
                                            product.status === 'out-stock',
                                        'text-blue-500':
                                            product.status === 'soon',
                                    }"
                                >
                                    <div
                                        :class="[
                                            'size-2 rounded-full',
                                            {
                                                'bg-green-500':
                                                    product.status ===
                                                    'in-stock',
                                                'bg-red-500':
                                                    product.status ===
                                                    'out-stock',
                                                'bg-blue-500':
                                                    product.status === 'soon',
                                            },
                                        ]"
                                    />
                                    <span class="font-medium">{{
                                        stockMessage
                                    }}</span>
                                </div>
                            </div>

                            <div class="space-y-2">
                                <h3 class="font-semibold">Description</h3>
                                <p class="text-gray-600">
                                    {{ localizedData?.description }}
                                </p>
                            </div>

                            <template v-if="product.status === 'in-stock'">
                                <ModelsProductsQuantitySelector
                                    v-model:model-value="quantity"
                                    :max-quantity="
                                        product.quantityInInventory -
                                        product.reservedQuantity
                                    "
                                    class="justify-stretch gap-6"
                                />

                                <div
                                    class="bg-gray-50 dark:bg-gray-800/40 rounded-lg p-4"
                                >
                                    <div
                                        class="flex items-center justify-between"
                                    >
                                        <span
                                            class="text-lg font-semibold select-none"
                                            >Total:</span
                                        >
                                        <span
                                            class="text-2xl font-bold text-purple-600"
                                            >{{ total?.format() }}</span
                                        >
                                    </div>
                                </div>
                            </template>

                            <div class="flex flex-col sm:flex-row gap-4">
                                <ModelsProductsAddToCartButton
                                    :status="product.status"
                                    :product-id="product.id"
                                    :quantity="quantity"
                                />

                                <Button
                                    variant="outline"
                                    size="icon"
                                    class="size-12 bg-transparent"
                                    @click="handleShare"
                                >
                                    <Share2 class="size-4" />
                                </Button>
                            </div>

                            <ModelsProductsFeatures />
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section class="py-8">
            <Tabs
                v-if="tabs.tabs.value && tabs.activeTabValue.value"
                :model-value="tabs.activeTabValue.value!"
                class="container max-w-6xl mx-auto"
            >
                <TabsList class="flex flex-wrap w-full px-2">
                    <TabsTrigger
                        v-for="tab in tabs.tabs.value"
                        :key="tab.meta.value"
                        :value="tab.meta.value"
                        @click="tabs.setActiveTab(tab.meta.value)"
                    >
                        {{ safeT(tab.meta.label) }}
                    </TabsTrigger>
                </TabsList>
                <TabsContent :value="tabs.activeTabValue.value!" class="mt-8">
                    <component
                        :is="tabs.component.value"
                        v-bind="tabs.props.value"
                    />
                </TabsContent>
            </Tabs>
        </section>

        <div class="mt-64 flex justify-end">
            <div class="flex items-center space-x-2">
                <Button variant="ghost" @click="$router.back()">
                    Go Back
                </Button>
                <Button
                    variant="ghost"
                    size="icon"
                    class="border"
                    @click="scrollToTop"
                >
                    <ArrowUpToLine class="size-4" />
                </Button>
            </div>
        </div>
    </section>
</template>
