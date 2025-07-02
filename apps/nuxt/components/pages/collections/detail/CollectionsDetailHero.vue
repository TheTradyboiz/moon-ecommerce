<script setup lang="ts">
    import { ZoomIn } from "lucide-vue-next";

    const { t } = useI18n({ useScope: "local" });
    const injection = useInjectionKeys();

    const id = injection.get("collection:id");

    const {
        data: collection,
        localizedData,
        mainImage,
        images,
    } = useCollection(id);
    
    const modal = useModal();
</script>

<template>
    <section v-if="collection?.data" class="relative overflow-hidden mb-8">
        <div class="relative h-96 md:h-[600px]">
            <NuxtImg
                v-if="mainImage"
                :src="mainImage.image"
                class="object-cover w-full h-full rounded-lg"
            />

            <div
                v-if="localizedData"
                class="absolute bottom-2 left-4 flex items-end"
            >
                <div class="container px-4 pb-12">
                    <div class="max-w-2xl text-white space-y-4">
                        <h1 class="text-4xl md:text-6xl font-bold">
                            {{ localizedData.name }}
                        </h1>
                        <p class="text-xl opacity-90">
                            {{ localizedData.description }}
                        </p>

                        <div class="flex items-center space-x-6 cursor-default">
                            <Badge variant="outline" class="text-white">{{
                                t("badge.products", {
                                    count: collection.data.productCount,
                                })
                            }}</Badge>
                        </div>
                    </div>
                </div>
            </div>

            <Button
                variant="outline"
                class="absolute top-4 right-4 cursor-pointer"
                @click="
                    {
                        modal.loadComponent({
                            loader: () =>
                                import(
                                    '~/components/common/image-gallery/ImageGalleryModal.vue'
                                ),
                            props: {
                                images: images,
                            },
                        });

                        modal.open.value = true;
                    }
                "
            >
                <ZoomIn class="mr-2 h-4 w-4" />
                {{
                    t("button.see_gallery", {
                        count: collection.data.productCount,
                    })
                }}
            </Button>
        </div>
    </section>
</template>

<i18n lang="yaml">
en-US:
    badge:
        products: "{count} Products"
    button:
        see_gallery: "View Gallery ({count})"

es-ES:
    badge:
        products: "{count} Productos"
    button:
        see_gallery: "Ver Galeria ({count})"
</i18n>
