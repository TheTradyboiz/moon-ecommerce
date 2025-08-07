<script setup lang="ts">
    import type { AsyncDataRequestStatus } from "#app";
    import { ZoomIn } from "lucide-vue-next";

    interface Props {
        status: MaybeRefOrGetter<AsyncDataRequestStatus>;
        mainImage: MaybeRefOrGetter<Models.Image.Base | undefined>;
        allImages: MaybeRefOrGetter<Models.Image.Base[]>;
        translations: MaybeRefOrGetter<
            Models.Collection.Translation.Base | undefined
        >;
        productCount: MaybeRefOrGetter<number>;
    }

    const props = defineProps<Props>();

    const { mainImage, allImages, translations, productCount } =
        useReactiveProps(props);

    const modal = useModal();

    function openGalleryModal() {
        if (allImages.value?.length === 0) return;

        modal.loadComponent({
            loader: () =>
                import(
                    "~/components/common/image-gallery/ImageGalleryModal.vue"
                ),
            props: {
                images: allImages.value,
            },
            key: "image:gallery",
        });

        modal.open.value = true;
    }
</script>

<template>
    <section class="relative overflow-hidden mb-8">
        <div class="relative h-96 md:h-[600px]">
            <AsyncWrapper :status="status">
                <template #pending>
                    <Skeleton class="w-full h-full rounded-lg" />

                    <div class="absolute bottom-2 left-4 flex items-end">
                        <div class="container px-4 pb-12">
                            <div class="max-w-2xl space-y-4">
                                <Skeleton class="w-full h-12" />
                                <Skeleton class="w-full h-7" />
                                <Skeleton class="w-[100px] h-5" />
                            </div>
                        </div>
                    </div>
                </template>
                <template #default>
                    <NuxtImg
                        v-if="mainImage"
                        :src="mainImage.image"
                        class="object-cover w-full h-full rounded-lg"
                    />

                    <div
                        v-if="translations"
                        class="absolute bottom-2 left-4 flex items-end"
                    >
                        <div class="container px-4 pb-12">
                            <div class="max-w-2xl text-white space-y-4">
                                <h1 class="text-4xl md:text-6xl font-bold">
                                    {{ translations.name }}
                                </h1>
                                <p class="text-xl opacity-90">
                                    {{ translations.description }}
                                </p>

                                <Badge variant="outline" class="text-white">
                                    {{
                                        $t(
                                            "models.collections.gallery.products",
                                            {
                                                count: productCount,
                                            },
                                        )
                                    }}
                                </Badge>
                            </div>
                        </div>
                    </div>
                </template>
            </AsyncWrapper>

            <Button
                v-if="(allImages?.length ?? 0) > 0"
                variant="outline"
                class="absolute top-4 right-4 cursor-pointer"
                @click="openGalleryModal"
            >
                <ZoomIn class="mr-2 h-4 w-4" />
                {{
                    $t("models.collections.gallery.see_gallery", {
                        count: allImages?.length,
                    })
                }}
            </Button>
        </div>
    </section>
</template>
