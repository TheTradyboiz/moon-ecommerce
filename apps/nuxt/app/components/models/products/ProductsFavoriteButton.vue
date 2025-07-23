<script setup lang="ts">
    import { Heart } from "lucide-vue-next";

    interface Props {
        initialFavorite: boolean;
        productId: Models.Product.Base["id"];
    }

    const props = defineProps<Props>();

    const errorToast = useServerErrorToast();

    const markedFavorite = useState(
        `${props.productId}:marked-favorite`,
        () => props.initialFavorite,
    );

    function handleClick() {
        if (markedFavorite.value) {
            $fetch("/api/data/products/favorites", {
                method: "DELETE",
                body: {
                    productId: props.productId,
                },
            })
                .then((response) => {
                    if (response.code !== "product-deleted") return;
                    markedFavorite.value = false;

                    toast.success(
                        $t("models.products.marked_favorite.removed.title"),
                    );
                })
                .catch((error) => errorToast.handle(error));

            return;
        }

        $fetch("/api/data/products/favorites", {
            method: "POST",
            body: {
                productId: props.productId,
            },
        })
            .then((response) => {
                if (response.code !== "product-set") return;
                markedFavorite.value = true;

                toast.success(
                    $t("models.products.marked_favorite.added.title"),
                );
            })
            .catch((error) => errorToast.handle(error));
    }
</script>

<template>
    <Button variant="outline" size="icon" @click="handleClick">
        <Heart
            class="size-5"
            :class="{ 'fill-red-500 text-red-500': markedFavorite }"
        />
    </Button>
</template>
