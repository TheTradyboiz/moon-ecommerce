<script setup lang="ts">
    import {
        Search,
        Package,
        CheckCircle,
        Truck,
        XCircle,
        RotateCcw,
        Clock,
    } from "lucide-vue-next";

    definePageMeta({
        title: "pages.orders.title",
        breadcrumb: {
            type: "item",
            label: "pages.orders.title",
            parent: {
                type: "link",
            },
        },
    });

    const orders = useState<Models.Order.CardOrder[]>(() => []);
    const meta = useState<Models.PaginationMeta>(
        "get:orders:pagination-meta",
        () => ({ page: 1, pageSize: 10, total: 0, totalPages: 0 }),
    );
    const errorToast = useServerErrorToast();
    const { safeT } = useSafeTranslation();

    const searchTerm = shallowRef("");
    const debouncedSearchTerm = useDebounce(searchTerm, 300);

    const store = useOrderFiltersStore();
    const { byId, byStatus, byTranslation } = storeToRefs(store);
    const filteredOrders = computed(() => {
        if (
            !searchTerm.value.trim() ||
            (!byId.value && !byStatus.value && !byTranslation.value)
        )
            return orders.value;

        const term = debouncedSearchTerm.value;

        return orders.value.filter((order) => {
            if (byId.value && order.id.toString().includes(term)) return true;

            if (byTranslation.value) {
                const hasMatchInTranslations = order.product.translations.some(
                    (translation) =>
                        translation.name.toLowerCase().includes(term),
                );
                if (hasMatchInTranslations) return true;
            }

            if (
                byStatus.value &&
                safeT(`models.orders.statuses.${order.status}`)
                    ?.toLocaleLowerCase()
                    .includes(term)
            )
                return true;
        });
    });

    function getStatusInfo(
        status: Models.Order.Select["status"],
    ): Models.Order.StatusInformation {
        switch (status) {
            case "delivered":
                return {
                    label: "models.orders.statuses.delivered",
                    color: "bg-green-100 text-green-700",
                    bgColor: "bg-green-100",
                    icon: CheckCircle,
                };
            case "shipped":
                return {
                    label: "models.orders.statuses.shipped",
                    color: "bg-blue-100 text-blue-700",
                    bgColor: "bg-blue-100",
                    icon: Truck,
                };
            case "processing":
                return {
                    label: "models.orders.statuses.processing",
                    color: "bg-yellow-100 text-yellow-700",
                    bgColor: "bg-yellow-100",
                    icon: Package,
                };
            case "cancelled":
                return {
                    label: "models.orders.statuses.cancelled",
                    color: "bg-red-100 text-red-700",
                    bgColor: "bg-red-100",
                    icon: XCircle,
                };
            case "refunded":
                return {
                    label: "models.orders.statuses.refunded",
                    color: "bg-purple-100 text-purple-700",
                    bgColor: "bg-purple-100",
                    icon: RotateCcw,
                };
            case "pending":
                return {
                    label: "models.orders.statuses.pending",
                    color: "bg-gray-100 text-gray-700",
                    bgColor: "bg-gray-100",
                    icon: Clock,
                };
        }
    }

    function loadPage(page: number) {
        $fetch("/api/data/orders", {
            method: "GET",
            query: {
                page,
                pageSize: 10,
            },
        })
            .then((response) => {
                if (response.code !== "orders-sent") return;

                const allOrders = [
                    ...orders.value,
                    ...response.data.map((order) => ({
                        ...order,
                        total: useCurrency(order.total, order.currency),
                        createdAt: new Date(order.createdAt),
                        updatedAt: new Date(order.updatedAt),
                        statusInfo: getStatusInfo(order.status),
                        product: {
                            ...order.product,
                            createdAt: new Date(order.product.createdAt),
                            updatedAt: new Date(order.product.updatedAt),
                            mainImage: {
                                ...order.product.mainImage,
                                createdAt: new Date(
                                    order.product.mainImage.createdAt,
                                ),
                            },
                        },
                    })),
                ].filter(
                    (order): order is Models.Order.CardOrder =>
                        order.product.translations !== undefined,
                );

                const uniqueOrders = Array.from(
                    new Map(
                        allOrders.map((order) => [order.id, order]),
                    ).values(),
                );

                orders.value = uniqueOrders;
                meta.value = response.meta;
            })
            .catch((error) => errorToast.handle(error));
    }
</script>

<template>
    <div class="container mx-auto h-full flex flex-col">
        <div class="px-4 py-6">
            <h1 class="text-2xl font-bold">Mis Pedidos</h1>
        </div>

        <div class="px-4 py-8">
            <div class="flex flex-col md:flex-row gap-4 mb-8">
                <div class="relative flex-1">
                    <Search
                        class="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-gray-400"
                    />
                    <Input
                        v-model="searchTerm"
                        placeholder="Buscar por numero de pedido o producto..."
                        class="pl-10"
                    />
                </div>

                <ModelsOrdersFiltersPopover />
            </div>
        </div>

        <PaginationRoot
            :items="filteredOrders"
            index="id"
            :meta="meta"
            @load-page="loadPage"
            class="space-y-4"
        >
            <!-- TODO: i18n -->
            <template #empty>
                <div
                    class="grow h-full flex flex-col items-center justify-center"
                >
                    <div
                        class="size-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4"
                    >
                        <Package class="size-12 text-gray-400" />
                    </div>
                    <h3 class="text-xl font-semibold mb-2">
                        No se encontraron pedidos
                    </h3>
                    <Button as-child>
                        <NuxtLink
                            to="/"
                            class="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 transition-colors"
                        >
                            Explorar Productos
                        </NuxtLink>
                    </Button>
                </div>
            </template>

            <template #item="{ $item }">
                <ModelsOrdersCard :order="$item" />
            </template>
        </PaginationRoot>
    </div>
</template>
