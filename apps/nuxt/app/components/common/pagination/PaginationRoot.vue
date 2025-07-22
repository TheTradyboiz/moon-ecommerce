<script setup lang="ts" generic="T extends Record<string, any>">
    const MAX_VISIBLE = 5;

    interface Props {
        items: T[] | undefined;
        index: keyof T;
        meta: {
            pageSize: MaybeRefOrGetter<number | undefined>;
            totalPages: MaybeRefOrGetter<number | undefined>;
        };
        onLoadPage: (page: number) => Promise<void> | void;
        url?: boolean;
        queryParam?: string;
    }

    type PaginationItem = { type: "item"; page: number } | { type: "ellipsis" };

    const props = withDefaults(defineProps<Props>(), {
        url: true,
        queryParam: "page",
    });
    const emit = defineEmits<{
        "load-page": [page: number];
    }>();

    defineOptions({
        inheritAttrs: false,
    });

    const contentContainer = useTemplateRef("content:container");
    const route = useRoute();
    const router = useRouter();

    const initialPage: number =
        props.url && route.query[props.queryParam]
            ? parseInt((route.query[props.queryParam] || "1").toString())
            : 1;

    const currentPage = ref(initialPage);
    const loading = ref(false);
    const contentHeigth = ref<number | null>(null);
    const scrollPosition = ref(0);

    const pageSize = computed(() => toValue(props.meta.pageSize));
    const totalPages = computed(() => toValue(props.meta.totalPages));

    const itemsToRender = computed(() => {
        if (!props.items?.length) return;

        return props.items.slice(
            (currentPage.value - 1) * (pageSize.value || 10),
            (currentPage.value - 1) * (pageSize.value || 10) +
                (pageSize.value || 10),
        );
    });

    const hasNext = computed(() => {
        if (!totalPages.value) return false;
        return currentPage.value < totalPages.value;
    });

    const hasPrevious = computed(() => currentPage.value > 1);

    const isEmpty = computed(
        () => !loading.value && (!props.items || props.items.length === 0),
    );

    const paginationItems = computed<PaginationItem[]>(() => {
        if (!totalPages.value) return [];

        const total = totalPages.value;
        const current = currentPage.value;
        const result: PaginationItem[] = [];

        if (total <= MAX_VISIBLE) {
            Array.from({ length: total }).forEach((_, index) =>
                result.push({ type: "item", page: index + 1 }),
            );

            return result;
        }

        result.push({ type: "item", page: 1 });

        if (current <= 3) {
            for (let i = 2; i <= 4; i++) result.push({ type: "item", page: i });

            result.push({ type: "ellipsis" });
            result.push({ type: "item", page: total });

            return result;
        }

        if (current >= total - 2) {
            result.push({ type: "ellipsis" });
            for (let i = total - 3; i <= total; i++) {
                if (i > 1) result.push({ type: "item", page: i });
            }
            return result;
        }

        result.push({ type: "ellipsis" });
        result.push({ type: "item", page: current - 1 });
        result.push({ type: "item", page: current });
        result.push({ type: "item", page: current + 1 });
        result.push({ type: "ellipsis" });
        result.push({ type: "item", page: total });

        return result;
    });

    function updateUrlQuery(page: number) {
        if (!props.url) return;

        const query = new Map(Object.entries(route.query));

        if (page === 1) {
            query.delete(props.queryParam);

            router.replace({
                path: route.path,
                query: Object.fromEntries(query),
            });

            return;
        }

        query.set(props.queryParam, page.toString());
        router.replace({
            path: route.path,
            query: Object.fromEntries(query),
        });
    }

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

        updateUrlQuery(newPage);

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
            await props.onLoadPage(currentPage.value);
            emit("load-page", currentPage.value);
        } finally {
            loading.value = false;
        }
    });

    onBeforeUnmount(() => {
        if (props.url && route.query[props.queryParam]) {
            const query = new Map(Object.entries(route.query));

            query.delete(props.queryParam);

            router.replace({
                path: route.path,
                query: Object.fromEntries(query),
            });
        }
    });
</script>

<template>
    <section class="w-full h-full">
        <div
            ref="content:container"
            class="relative transition-all duration-300 w-full h-full"
        >
            <div v-if="loading" class="py-4 flex justify-center">
                <div
                    class="animate-spin h-5 w-5 border-2 border-primary rounded-full border-t-transparent"
                />
            </div>

            <div v-if="isEmpty" class="w-full h-full">
                <slot name="empty" />
            </div>

            <div v-if="itemsToRender" v-bind="$attrs" class="w-full">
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
            v-if="totalPages && totalPages > 1"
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
