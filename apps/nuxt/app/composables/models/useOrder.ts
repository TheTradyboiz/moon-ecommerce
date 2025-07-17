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
                if (response.code !== "order-created") return;

                toast.success(t("models.orders.created.title"), {
                    description: t("models.orders.created.description"),
                });

                $eventBus.emit("shopping-bag:product-count:refresh");

                const localeRoute = $localeRoute({ path: "/" });
                if (localeRoute) router.push(localeRoute);
            })
            .catch((error) => errorToast.handle(error))
            .finally(() => (loading.value = false));
    }

    return {
        createOrder,
    };
}
