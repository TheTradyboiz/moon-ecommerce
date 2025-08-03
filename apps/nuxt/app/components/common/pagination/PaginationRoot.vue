<script setup lang="ts" generic="T extends Record<string, any>">
    interface Props {
        items: T[] | undefined;
        index: keyof T;
        pageSize: MaybeRefOrGetter<number>;
        totalPages: MaybeRefOrGetter<number>;
        onLoadPage: (page: number) => Promise<void> | void;
        url?: boolean;
        queryParam?: string;
        delayOnMount?: number;
    }

    type PaginationItem = { type: "item"; page: number } | { type: "ellipsis" };

    const props = withDefaults(defineProps<Props>(), {
        url: true,
        queryParam: "page",
        delayOnMount: 2000,
    });

    const emit = defineEmits<{
        "load-page": [page: number];
    }>();

    defineOptions({
        inheritAttrs: false,
    });

    const { pageSize, totalPages } = useReactiveProps(props);

    const contentContainer = useTemplateRef("content:container");
    const itemsToRender = computed(() => {
        if (!props.items) return [];

        return props.items.slice(
            (currentPage.value - 1) * pageSize.value,
            (currentPage.value - 1) * pageSize.value + pageSize.value,
        );
    });

    const currentPage = useRouteQuery("page", 1, {
        transform: Number,
        mode: "replace",
    });

    const loading = ref(false);
    const contentHeigth = ref<number | null>(null);
    const scrollPosition = ref(0);

    const hasNext = computed(() => {
        if (!totalPages.value) return false;
        return currentPage.value < totalPages.value;
    });

    const hasPrevious = computed(() => currentPage.value > 1);

    const isEmpty = computed(
        () => !loading.value && (!props.items || props.items.length === 0),
    );

    const shouldPaginate = computed(
        () => !!totalPages.value && totalPages.value > 1,
    );

    const paginationItems = computed<PaginationItem[]>(() => {
        if (!totalPages.value) return [];

        const total = totalPages.value;
        const current = currentPage.value;
        const result: PaginationItem[] = [];

        if (total <= CONSTANTS.COMPONENTS.PAGINATION.MAX_ITEMS) {
            Array.from({ length: total }).forEach((_, index) =>
                result.push({ type: "item", page: index + 1 }),
            );

            return result;
        }

        result.push({ type: "item", page: 1 });

        let start = Math.max(
            2,
            current -
                Math.floor((CONSTANTS.COMPONENTS.PAGINATION.MAX_ITEMS - 3) / 2),
        );
        let end = Math.min(
            total - 1,
            current +
                Math.floor((CONSTANTS.COMPONENTS.PAGINATION.MAX_ITEMS - 3) / 2),
        );

        if (start <= 2) {
            end = start + (CONSTANTS.COMPONENTS.PAGINATION.MAX_ITEMS - 3);
            end = Math.min(end, total - 1);
        }

        if (end >= total - 1) {
            start = end - (CONSTANTS.COMPONENTS.PAGINATION.MAX_ITEMS - 3);
            start = Math.max(start, 2);
        }

        if (start > 2) {
            result.push({ type: "ellipsis" });
        }

        for (let i = start; i <= end; i++) {
            result.push({ type: "item", page: i });
        }

        if (end < total - 1) {
            result.push({ type: "ellipsis" });
        }

        result.push({ type: "item", page: total });

        return result;
    });

    async function changePage(newPage: number) {
        if (newPage === currentPage.value || loading.value) return;
        if (newPage < 1 || (totalPages.value && newPage > totalPages.value))
            return;

        window.scrollTo({ top: 0, behavior: "smooth" });

        scrollPosition.value = window.scrollY;

        if (contentContainer.value)
            contentHeigth.value = contentContainer.value.offsetHeight;

        loading.value = true;
        currentPage.value = newPage;

        try {
            await props.onLoadPage(newPage);
            emit("load-page", newPage);

            setTimeout(() => {
                contentHeigth.value = null;

                if (!contentContainer.value) return;

                const containerTop =
                    contentContainer.value.getBoundingClientRect().top +
                    window.scrollY;

                if (
                    containerTop < window.scrollY ||
                    containerTop > window.scrollY + window.innerHeight
                ) {
                    contentContainer.value.scrollIntoView({
                        behavior: "smooth",
                        block: "nearest",
                    });
                }
            }, 500);
        } finally {
            loading.value = false;
        }
    }

    useResizeObserver(contentContainer, (entries) => {
        const entry = entries[0];

        if (entry && !loading.value) contentHeigth.value = null;
    });

    onMounted(async () => {
        loading.value = true;

        try {
            await sleep(props.delayOnMount);
            await props.onLoadPage(currentPage.value);
            emit("load-page", currentPage.value);
        } finally {
            loading.value = false;
        }
    });
</script>

<template>
    <section class="w-full h-full">
        <div
            ref="content:container"
            class="relative transition-all duration-300 w-full h-full"
        >
            <div v-if="loading">
                <slot
                    name="skeleton"
                    v-bind="{ pageSize: pageSize || 10, $attrs }"
                >
                    <slot name="loading">
                        <div
                            class="w-full h-full flex items-center justify-center"
                        >
                            <BarsSpinner />
                        </div>
                    </slot>
                </slot>
            </div>

            <div v-if="!loading && isEmpty" class="w-full h-full">
                <slot name="empty" />
            </div>

            <div v-if="props.items" v-bind="$attrs" class="w-full">
                <template
                    v-for="(item, __index) in itemsToRender"
                    :key="item[index]"
                >
                    <slot
                        name="item"
                        v-bind="{ ...item, $item: item, $index: __index }"
                    />
                </template>
            </div>
        </div>

        <Pagination
            v-if="shouldPaginate"
            :items-per-page="pageSize || 10"
            class="mt-6"
        >
            <PaginationContent>
                <PaginationPrevious
                    :disabled="!hasPrevious || loading"
                    @click="changePage(currentPage - 1)"
                >
                    Anterior
                </PaginationPrevious>

                <template
                    v-for="(item, idx) in paginationItems"
                    :key="`${item.type}-${idx}`"
                >
                    <template v-if="item.type === 'item'">
                        <PaginationItem
                            :value="item.page"
                            :is-active="item.page === currentPage"
                            @click="changePage(item.page)"
                        >
                            {{ item.page }}
                        </PaginationItem>
                    </template>

                    <template v-if="item.type === 'ellipsis'">
                        <PaginationEllipsis />
                    </template>
                </template>

                <PaginationNext
                    :disabled="!hasNext || loading"
                    @click="changePage(currentPage + 1)"
                >
                    Siguiente
                </PaginationNext>
            </PaginationContent>
        </Pagination>
    </section>
</template>
