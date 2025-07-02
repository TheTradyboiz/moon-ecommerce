<script setup lang="ts">
    import { ZoomIn } from "lucide-vue-next";
    import { z } from "zod";

    const { $localeRoute } = useNuxtApp();

    const route = useRoute();
    const id = z.coerce.number().parse(route.params.id.toString());

    await $fetch("/api/data/collections/exists", {
        method: "GET",
        query: {
            id,
        },
        onResponseError() {
            navigateTo($localeRoute({ path: "/" }));
            return;
        },
    });

    const {
        data: collection,
        localizedData,
        mainImage,
        images,
    } = useCollection(id);
    const breadcrumbs = useBreadcrumb();
    const modal = useModal();

    onMounted(() => {
        watch(
            () => localizedData.value,
            () => {
                if (!localizedData.value?.name) return;

                breadcrumbs.push({
                    type: "item",
                    label: localizedData.value.name,
                    href: route.path,
                    parent: {
                        type: "link",
                    },
                });
            },
            { immediate: true, once: true },
        );
    });
</script>

<template>
    <div v-if="collection?.data">
        <Head>
            <Title v-if="localizedData">{{ localizedData.name }}</Title>
        </Head>

        <section class="relative overflow-hidden mb-8">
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

                            <div class="flex items-center space-x-6">
                                <Badge
                                    >{{
                                        collection.data.productCount
                                    }}
                                    Productos</Badge
                                >
                            </div>
                        </div>
                    </div>
                </div>

                <Button
                    variant="outline"
                    class="absolute top-4 right-4"
                    @click="
                        {
                            modal.loadComponent({
                                loader: () =>
                                    import(
                                        '~/components/common/image-gallery/ImageGalleryModal.vue'
                                    ),
                                props: {
                                    images,
                                },
                            });

                            modal.open.value = true;
                        }
                    "
                >
                    <ZoomIn class="mr-2 h-4 w-4" />
                    Ver Galería ({{ collection.data.productCount }})
                </Button>
            </div>
        </section>
    </div>
</template>
