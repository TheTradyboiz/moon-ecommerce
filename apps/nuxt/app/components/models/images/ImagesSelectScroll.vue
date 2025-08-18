<script setup lang="ts">
    import { Plus } from "lucide-vue-next";

    interface Props {
        initialSelected: Models.Image.Base["id"][];
    }

    const props = defineProps<Props>();

    defineEmits<{
        submit: [Set<Models.Image.Base["id"]>];
    }>();

    const { loading } = useLoading();
    const currentPage = ref<number>(0);
    const images = useState<Models.Image.Base[]>(
        "images-select-scroll:images",
        () => [],
    );
    const meta = useState<Models.PaginationMeta>(
        "images-select-scroll:meta",
        () => ({ page: 1, pageSize: 10, total: 0, totalPages: 0 }),
    );
    const hasMore = computed(() => meta.value.page <= meta.value.totalPages);

    function loadPage() {
        loading.value = true;

        $fetch("/api/data/images", {
            method: "GET",
            query: {
                page: ++currentPage.value,
                pageSize: meta.value.pageSize,
            },
        })
            .then((response) => {
                if (response.code !== "images-sent") return;

                const allImages = [
                    ...images.value,
                    ...response.data.map((image) => ({
                        ...image,
                        createdAt: new Date(image.createdAt),
                    })),
                ];

                const uniqueImages = Array.from(
                    new Map(
                        allImages.map((image) => [image.id, image]),
                    ).values(),
                );

                images.value = uniqueImages;
                meta.value = response.meta;
            })
            .catch((error) => console.error(error))
            .finally(() => (loading.value = false));
    }

    onMounted(() => {
        loadPage();
    });
</script>

<template>
    <SelectScrollList
        :data="images"
        index="id"
        :initial-selected="props.initialSelected"
        :loading="loading"
        :has-more="hasMore"
        :component="{ itemHeight: 192 }"
        multiple
        @load-mode="loadPage"
        @submit="(values) => $emit('submit', values)"
    >
        <template #header>
            <SheetTitle>Select an Image</SheetTitle>
            <SheetDescription />
        </template>

        <template #trigger>
            <slot name="trigger">
                <Button variant="outline" size="sm">
                    <Plus class="mr-2 size-4" />
                    Añadir nueva
                </Button>
            </slot>
        </template>

        <template #submit> Submit </template>

        <template #default="{ image, createdAt, $selected, $toggleSelect }">
            <div
                class="relative group w-full cursor-pointer rounded-2xl overflow-hidden h-54"
                @click="$toggleSelect"
            >
                <NuxtImg
                    :src="image"
                    class="w-full h-full object-cover transition-transform group-hover:scale-110"
                />

                <div class="absolute top-3 right-3">
                    <Checkbox :model-value="$selected" @click="$toggleSelect" />
                </div>

                <div class="absolute left-3 bottom-3">
                    <Badge>
                        {{ createdAt.toDateString() }}
                    </Badge>
                </div>
            </div>
        </template>
    </SelectScrollList>
</template>
