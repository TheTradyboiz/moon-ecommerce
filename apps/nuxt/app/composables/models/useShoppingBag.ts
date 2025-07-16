import type { H3Error } from "h3";

export default function () {
    const { $eventBus, $localeRoute } = useNuxtApp();
    const { t } = useI18n();
    const { loading } = useLoading();
    const modal = useModal();

    async function addToCart({
        id,
        quantity,
    }: Pick<Models.Product.Base, "id"> & {
        quantity: MaybeRefOrGetter;
    }) {
        loading.value = true;

        await new Promise((resolve) => setTimeout(resolve, 10000));

        $fetch("/api/data/shopping-bag/add-product", {
            method: "POST",
            body: {
                productId: id,
                quantity: toValue(quantity),
            },
        })
            .then((response) => {
                if (modal.open.value) modal.open.value = false;

                if (response.code === "product-added") {
                    toast.success(
                        t("models.shopping_bag.add_product.added.title"),
                        {
                            description: t(
                                "models.shopping_bag.add_product.added.description",
                            ),
                            action: {
                                label: t("models.shopping_bag.buttons.see"),
                                async onClick() {
                                    await navigateTo(
                                        $localeRoute({ name: "shopping-bag" }),
                                    );
                                },
                            },
                        },
                    );

                    $eventBus.emit("shopping-bag:product-count:refresh");
                    $eventBus.emit("shopping-bag:update");

                    return;
                }

                if (response.code === "product-updated") {
                    toast.warning(
                        t("models.shopping_bag.add_product.updated.title"),
                        {
                            description: t(
                                "models.shopping_bag.add_product.updated.description",
                            ),
                            action: {
                                label: t("models.shopping_bag.buttons.see"),
                                async onClick() {
                                    await navigateTo(
                                        $localeRoute({ name: "shopping-bag" }),
                                    );
                                },
                            },
                        },
                    );

                    $eventBus.emit("shopping-bag:update");

                    return;
                }
            })
            .catch((error: H3Error) => useServerErrorToast().handle(error))
            .finally(() => (loading.value = false));
    }

    function deleteProduct({ id }: Pick<Models.Product.Base, "id">) {
        $fetch("/api/data/shopping-bag/delete-product", {
            method: "DELETE",
            body: {
                productId: id,
            },
        })
            .then((response) => {
                if (response.code !== "product-deleted") return;

                $eventBus.emit("shopping-bag:update");
            })
            .catch((error) =>
                useServerErrorToast().handle(error, {
                    handler: {
                        delete_error: {
                            title: t(
                                "models.shopping_bag.delete_product.error.title",
                            ),
                        },
                    },
                }),
            );
    }

    return {
        addToCart,
        deleteProduct,
    };
}
