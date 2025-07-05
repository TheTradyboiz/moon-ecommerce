<script setup lang="ts">
    import { X, Trash } from "lucide-vue-next";

    interface Props {
        image: Models.Image.Base;
    }

    defineProps<Props>();

    const { $eventBus } = useNuxtApp();
    const { t } = useI18n();
    const { open } = useModal();

    function deleteImage(id: Models.Image.Base["id"]) {
        $fetch("/api/data/images", {
            method: "DELETE",
            query: {
                id,
            },
        })
            .then((response) => {
                if (response.code !== "image-deleted") return;

                $eventBus.emit("images:deleted", { id });

                toast.success(t("models.images.delete.success.image_deleted"));

                open.value = false;
            })
            .catch((error) => console.error(error));
    }
</script>

<template>
    <DialogContent>
        <DialogHeader>
            <DialogTitle />
            <DialogDescription>
                Image created at: {{ image.createdAt.toLocaleString() }}
            </DialogDescription>
        </DialogHeader>

        <NuxtImg :src="image.image" class="w-full rounded-lg" />

        <div class="flex space-x-2">
            <DialogClose as-child>
                <Button class="grow flex items-center">
                    <X class="size-4" />
                    <span>Cancel</span>
                </Button>
            </DialogClose>

            <Button
                variant="destructive"
                class="grow flex items-center"
                @click="deleteImage(image.id)"
            >
                <Trash class="size-4" />
                <span>Delete</span>
            </Button>
        </div>
    </DialogContent>
</template>
