<script setup lang="ts">
    interface Props {
        images: MaybeRefOrGetter<Models.Image.Base[] | undefined>;
    }

    const { t } = useI18n({ useScope: "local" });
    const props = defineProps<Props>();

    const imageList = computed(() => toValue(props.images));

    const selectedImage = useState<{
        image: Models.Image.Base | undefined;
        index: number;
    }>(() => ({ image: imageList.value?.at(0), index: 0 }));

    function selectImage(image: Models.Image.Base, index: number) {
        selectedImage.value = { image, index };
    }
</script>

<template>
    <DialogContent
        class="max-w-[80dvw] sm:max-w-[65dvw] w-full max-h-[90vh] p-0 flex flex-col"
    >
        <DialogHeader class="px-6 py-4 border-b flex-shrink-0">
            <DialogTitle class="text-xl font-semibold">{{
                t("title")
            }}</DialogTitle>
            <DialogDescription />
        </DialogHeader>

        <div class="flex flex-1 min-h-0">
            <div class="border-r bg-muted/20 flex flex-col">
                <div class="flex-1 p-4 overflow-y-scroll space-y-3">
                    <div
                        v-for="(image, index) in imageList"
                        :key="image.id"
                        class="cursor-pointer size-12 md:size-24"
                        @click="selectImage(image, index)"
                    >
                        <NuxtImg
                            :src="image.image"
                            class="w-full h-full object-cover rounded-lg"
                        />
                    </div>
                </div>
            </div>

            <div class="flex-1 flex flex-col min-w-0">
                <div
                    class="flex-1 flex items-center justify-center p-6 bg-muted/10 min-h-0"
                >
                    <div
                        class="relative w-full h-full flex items-center justify-center"
                    >
                        <NuxtImg
                            :src="selectedImage?.image?.image"
                            class="max-w-full max-h-full object-contain rounded-lg shadow-xl"
                        />
                    </div>
                </div>

                <div
                    class="p-4 border-t flex-shrink-0 flex items-center justify-between"
                >
                    <p class="text-sm text-muted-foreground">
                        {{
                            t("image_of", {
                                image: selectedImage.index + 1,
                                of: imageList?.length,
                            })
                        }}
                    </p>

                    <div class="flex space-x-2">
                        <SettingsLocale />
                        <SettingsColorMode />
                    </div>
                </div>
            </div>
        </div>
    </DialogContent>
</template>

<style scoped>
    ::-webkit-scrollbar {
        width: 0.5rem;
    }

    ::-webkit-scrollbar-track {
        background: transparent;
    }

    ::-webkit-scrollbar-thumb {
        background: #969191;
        border-radius: 0.2rem;
    }
</style>

<i18n lang="yaml">
en-US:
    title: "Image Gallery"
    image_of: "Image {image} of {of}"

es-ES:
    title: "Galeria de Imagenes"
    image_of: "Imagen {image} of {of}"
</i18n>
