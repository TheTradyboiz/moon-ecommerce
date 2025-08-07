import {
    CheckCircle,
    Clock,
    Package,
    RotateCcw,
    Truck,
    XCircle,
} from "lucide-vue-next";

export default function () {
    const { $localeRoute, $eventBus } = useNuxtApp();

    const { t } = useI18n();
    const { loading } = useLoading();

    const store = usePlaceOrderStore();
    const { addressId } = storeToRefs(store);

    const errorToast = useServerErrorToast();

    const router = useRouter();

    function createOrder() {
        loading.value = true;

        $fetch("/api/data/orders", {
            method: "POST",
            body: {
                addressId: addressId.value,
            },
        })
            .then((response) => {
                if (response.code !== "order-created")
                    return;

                toast.success(t("models.orders.created.title"), {
                    description: t("models.orders.created.description"),
                });

                $eventBus.emit("shopping-bag:product-count:refresh");

                const localeRoute = $localeRoute({ path: "/" });
                if (localeRoute)
                    router.push(localeRoute);
            })
            .catch(error => errorToast.handle(error))
            .finally(() => (loading.value = false));
    }

    function getStatusInfo(
        status: Models.Order.Select["status"],
    ): Models.Order.StatusInformation {
        switch (status) {
            case "delivered":
                return {
                    label: "models.orders.statuses.delivered",
                    class: "bg-green-100 text-green-700",
                    icon: CheckCircle,
                };
            case "shipped":
                return {
                    label: "models.orders.statuses.shipped",
                    class: "bg-blue-100 text-blue-700",
                    icon: Truck,
                };
            case "processing":
                return {
                    label: "models.orders.statuses.processing",
                    class: "bg-yellow-100 text-yellow-700",
                    icon: Package,
                };
            case "cancelled":
                return {
                    label: "models.orders.statuses.cancelled",
                    class: "bg-red-100 text-red-700",
                    icon: XCircle,
                };
            case "refunded":
                return {
                    label: "models.orders.statuses.refunded",
                    class: "bg-purple-100 text-purple-700",
                    icon: RotateCcw,
                };
            case "pending":
                return {
                    label: "models.orders.statuses.pending",
                    class: "bg-gray-100 text-gray-700 dark:bg-gray-900 dark:text-gray-400",
                    icon: Clock,
                };
        }
    }

    return {
        createOrder,
        getStatusInfo,
    };
}
