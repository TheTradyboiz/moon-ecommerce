<script setup lang="ts">
    /**
     * TODO
     * Add loading state
     *
     */

    import { Plus } from "lucide-vue-next";
    import { MasonryInfiniteGrid } from "@egjs/vue3-infinitegrid";

    const { $eventBus } = useNuxtApp();

    const { loadComponent, open } = useModal();
    const { images, meta, loadPage, hasNext, refresh } = useImages();

    const container = templateRef("container");
    const sentinel = templateRef("sentinel");

    // @ts-expect-error it works, so ...
    const masonryGrid = templateRef("masonryGrid");

    const currentPage = useState(() => 1);
    const columnCount = useState(() => 3);

    const { stop } = useIntersectionObserver(
        sentinel,
        ([entry]) => {
            if (entry.isIntersecting) loadNextPage();
        },
        { threshold: 0.1, rootMargin: "200px" },
    );

    const { stop: stopResize } = useResizeObserver(container, () =>
        calculateColumns(),
    );

    function calculateColumns() {
        if (!container.value) return;

        const width = container.value.clientWidth;
        const itemMinWidth = 300;
        const gap = 6;

        const columns = Math.floor(width / (itemMinWidth + gap));

        columnCount.value = Math.max(1, Math.min(columns, 6));

        nextTick(() => {
            if (!masonryGrid.value) return;
            masonryGrid.value.renderItems();
        });
    }

    function loadNextPage() {
        if (!hasNext.value) return;

        currentPage.value++;
        loadPage(currentPage.value);
    }

    onMounted(() => {
        loadPage(1);

        nextTick(() => {
            calculateColumns();
        });

        watch(
            () => images.value.length,
            () => {
                nextTick(() => {
                    if (!masonryGrid.value) return;
                    masonryGrid.value.renderItems();
                });
            },
            { immediate: true },
        );

        $eventBus.on("images:deleted", ({ id }) => {
            images.value = images.value.filter((image) => image.id !== id);

            if (meta.value) {
                meta.value = {
                    ...meta.value,
                    total: meta.value.total - 1,
                };
            }

            nextTick(() => {
                if (!masonryGrid.value) return;
                masonryGrid.value.renderItems();
            });

            refresh()?.catch(() => {
                setTimeout(() => {
                    window.location.reload();
                }, 2000);
            });
        });

        $eventBus.on("images:refresh", () => {
            refresh()?.then(() => {
                nextTick(() => {
                    if (!masonryGrid.value) return;
                    masonryGrid.value.renderItems();
                });
            });
        });
    });

    onBeforeUnmount(() => {
        stop();
        stopResize();

        $eventBus.off("images:deleted");
        $eventBus.off("images:refresh");
    });
</script>

<template>
    <div ref="container">
        <div class="mb-6 flex items-center justify-between">
            <p class="text-muted-foreground">
                {{ $t("models.images.create.slogan") }}
            </p>
            <Button
                @click="
                    {
                        loadComponent({
                            loader: () =>
                                import(
                                    '~/components/admin/models/images/ImagesUpload.vue'
                                ),
                        });

                        open = true;
                    }
                "
            >
                <Plus class="w-4 h-4 mr-2" />
                {{ $t("models.images.create.buttons.add") }}
            </Button>
        </div>

        <div class="space-y-4">
            <div class="flex w-full justify-between items-center">
                <h2 class="text-2xl font-semibold">
                    {{ $t("models.images.view.my_images") }}
                </h2>
                <p class="text-sm text-muted-foreground">
                    {{
                        $t("models.images.view.count", {
                            count: meta?.total || 0,
                        })
                    }}
                </p>
            </div>

            <ClientOnly>
                <MasonryInfiniteGrid
                    ref="masonryGrid"
                    class="w-full"
                    :gap="6"
                    @request-append="loadNextPage"
                    @request-prepend="() => {}"
                    @change-scroll="() => {}"
                    @render-complete="() => {}"
                >
                    <div
                        v-for="item in images"
                        :key="item.id"
                        class="break-inside-avoid"
                        @click="
                            {
                                loadComponent({
                                    loader: () =>
                                        import(
                                            '~/components/admin/models/images/ImagesManageModal.vue'
                                        ),
                                    props: {
                                        image: item,
                                    },
                                });

                                open = true;
                            }
                        "
                    >
                        <NuxtImg
                            :src="item.image"
                            class="w-72 h-auto rounded-md shadow-md transition-transform duration-200 hover:scale-105"
                        />
                    </div>
                </MasonryInfiniteGrid>
            </ClientOnly>

            <div
                v-if="meta?.total"
                ref="sentinel"
                class="h-px mt-96 bg-gray-950/5"
            />
        </div>
    </div>
</template>
