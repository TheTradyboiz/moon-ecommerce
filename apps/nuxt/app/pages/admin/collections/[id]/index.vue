<script setup lang="ts">
    import type { Locale } from "#i18n";
    import { Check, Edit, Package, Plus, Trash, Upload } from "lucide-vue-next";

    const { $localeRoute } = useNuxtApp();
    const id = useRouteParams("id", -1, { transform: Number });

    useSetI18nParams()({
        "en-US": { id: id.value },
        "es-ES": { id: id.value },
    });

    const { locale } = useI18n();
    const editingLocale = useState<Locale>(() => locale.value);

    const route = useRoute();
    const breadcrumb = useBreadcrumb();
    const modal = useModal();
    const confirmation = useConfirmationModal();
    const errorToast = useServerErrorToast();

    const {
        collection,
        localizedData,
        mainImage,
        allImages,
        products,
        productMeta,
        loadPage,
    } = useCollection(id, { key: "admin" });
    const translationsMap = useState(
        `collection:${id.value}:translations`,
        () =>
            new Map<
                Locale,
                Omit<Models.Collection.Translation.Base, "locale">
            >(),
    );
    const originalTranslationsMap = useState(
        `collection:${id.value}:translations:original`,
        () =>
            new Map<
                Locale,
                Omit<Models.Collection.Translation.Base, "locale">
            >(),
    );

    const currentTranslation = computed(() =>
        translationsMap.value.get(editingLocale.value),
    );

    const displayImages = useState<Models.Image.Base[]>(() => []);

    const selectedStatus = useState<Models.Collection.Status>(
        () => collection.value?.data.status || "inactive",
    );

    const activeUntil = useState<string>(() => "");

    const hasChanges = computed(() => {
        const initialTranslations = originalTranslationsMap.value.get(
            editingLocale.value,
        );
        const modifiedTranslations = translationsMap.value.get(
            editingLocale.value,
        );

        if (!initialTranslations || !modifiedTranslations) return false;

        const translationsChange =
            JSON.stringify(initialTranslations) !==
            JSON.stringify(modifiedTranslations);

        const mainImageChange =
            displayImages.value[0]?.id !== mainImage.value?.id;

        const originalSecondaryImages = new Set(
            collection.value?.data.images.map((image) => image.id) || [],
        );

        const currentSecondaryImages = new Set(
            displayImages.value.slice(1).map((img) => img.id),
        );

        const addedImages = [...currentSecondaryImages].filter(
            (id) => !originalSecondaryImages.has(id),
        );
        const removedImages = [...originalSecondaryImages].filter(
            (id) => !currentSecondaryImages.has(id),
        );

        const imagesContentChange =
            addedImages.length > 0 || removedImages.length > 0;

        const lengthImagesChange =
            displayImages.value.length !==
            (collection.value?.data.images.length || 0) +
                (mainImage.value ? 1 : 0);

        const statusChange =
            selectedStatus.value !== collection.value?.data.status;

        const activeUntilChange =
            (activeUntil.value || null) !==
            (collection.value?.data.activeUntil || null);

        return (
            translationsChange ||
            mainImageChange ||
            lengthImagesChange ||
            statusChange ||
            activeUntilChange ||
            imagesContentChange
        );
    });

    const contextMenuItems = computed<Components.GenericDropdown.Item[][][]>(
        () =>
            displayImages.value?.map<Components.GenericDropdown.Item[][]>(
                (image) => [
                    [
                        {
                            label: "models.collections.gallery.actions.mark_primary.title",
                            action: () => setMainImage(image.id),
                            icon: Check,
                        },
                        {
                            label: "models.collections.gallery.actions.delete.title",
                            action: () =>
                                confirmation.show({
                                    action: () => deleteImage(image.id),
                                }),
                            icon: Trash,
                        },
                    ],
                ],
            ) ?? [],
    );

    function handleOpenImagesUploadModal() {
        modal.loadComponent({
            loader: () => import("@/components/models/images/ImagesUpload.vue"),
            key: "images:upload",
        });

        modal.open.value = true;
    }

    async function setMainImage(imageId: Models.Image.Base["id"]) {
        const targetImage = displayImages.value.find(
            (image) => image.id === imageId,
        );
        if (!targetImage) return;

        const restImages = displayImages.value.filter(
            (image) => image.id !== targetImage.id,
        );

        displayImages.value = [targetImage, ...restImages];
    }

    function deleteImage(imageId: Models.Image.Base["id"]) {
        const targetImage = displayImages.value.find(
            (image) => image.id === imageId,
        );

        if (!targetImage) return;

        if (targetImage.id === displayImages.value[0]?.id) {
            toast.error(
                $t("models.collections.gallery.errors.delete_main_image.title"),
            );

            return;
        }

        const updatedImages = displayImages.value.filter(
            (image) => image.id !== targetImage.id,
        );

        displayImages.value = updatedImages;
    }

    function deleteProduct(productId: Models.Product.Base["id"]) {
        products.value = products.value.filter(
            (product) => product.id !== productId,
        );
    }

    function handleUpdate() {
        $fetch("/api/admin/collections", {
            method: "PATCH",
            body: {
                id: id.value,
                translations: Array.from(
                    translationsMap.value.entries(),
                ).map<Models.Collection.Translation.Base>(([key, value]) => ({
                    name: value.name,
                    locale: key,
                    description: value.description,
                    longDescription: value.longDescription,
                })),
                status: selectedStatus.value,
                activeUntil: activeUntil.value,
                mainImage: displayImages.value[0]?.id,
                images: displayImages.value.slice(1).map((image) => image.id),
            },
        })
            .then(() => window.location.reload())
            .catch((error) => errorToast.handle(error));
    }

    function handleImagesSelect(selectedIds: Set<Models.Image.Base["id"]>) {
        const availableImages = new Set(
            displayImages.value.map((image) => image.id),
        );

        const needToFetch = Array.from(selectedIds).filter(
            (id) => !availableImages.has(id),
        );

        Promise.all(
            needToFetch.map((imageId) => $fetch(`/api/data/images/${imageId}`)),
        )
            .then((responses) => {
                const images = responses.map<Models.Image.Base>(({ data }) => ({
                    id: data.id,
                    image: data.image as Branded.Base64,
                    createdAt: new Date(data.createdAt),
                }));

                displayImages.value = [
                    ...displayImages.value.filter((image) =>
                        selectedIds.has(image.id),
                    ),
                    ...images,
                ];
            })
            .catch((error) => errorToast.handle(error));
    }

    function handleProductModal() {
        modal.loadComponent({
            loader: () =>
                import(
                    "@/components/models/products/ProductsSelectSearchModal.vue"
                ),
            key: "products:select-search",
        });

        modal.open.value = true;
    }

    onMounted(() => {
        whenever(
            localizedData,
            () => {
                breadcrumb.afterInit(() => [
                    {
                        type: "item",
                        label: localizedData.value?.name || "",
                        href: route.path,
                        key: "collection:collection",
                        parent: {
                            type: "link",
                        },
                    },
                ]);
            },
            { immediate: true, once: true, flush: "post" },
        );

        watchEffect(() => {
            if (!collection.value?.data) return;

            collection.value.data.translations.forEach((translation) => {
                const localeCode = translation.locale as Locale;

                translationsMap.value.set(localeCode, {
                    ...translation,
                });

                originalTranslationsMap.value.set(localeCode, {
                    ...translation,
                });
            });

            activeUntil.value = collection.value.data.activeUntil || "";
            selectedStatus.value = collection.value.data.status;
        });

        watchEffect(() => {
            if (allImages.value) {
                displayImages.value = [...allImages.value];
            }
        });

        $fetch("/api/data/collections/exists", {
            method: "GET",
            query: {
                id: id.value,
            },
            onResponseError() {
                navigateTo(
                    $localeRoute({
                        name: "admin-collections",
                        query: {
                            error: "object_not_found" satisfies ServerResponse.ErrorType,
                        },
                    }),
                );
            },
        });
    });

    onUnmounted(() => {
        translationsMap.value.clear();
        originalTranslationsMap.value.clear();
        displayImages.value.length = 0;
    });
</script>

<template>
    <div>
        <Head>
            <Title v-if="localizedData">
                {{ localizedData.name }}
            </Title>
        </Head>

        <section class="container px-4 mx-auto">
            <div class="grid lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <div class="flex items-center justify-between">
                                <CardTitle class="font-bold text-lg">
                                    Informacion Basica
                                </CardTitle>
                                <SettingsLocale
                                    v-model="editingLocale"
                                    behavior="select"
                                />
                            </div>
                        </CardHeader>

                        <CardContent class="space-y-6">
                            <Alert class="bg-blue-50">
                                <AlertTitle class="text-blue-800">
                                    Editando en
                                    <span class="font-bold underline">
                                        {{ editingLocale }}
                                    </span>
                                </AlertTitle>
                                <AlertDescription>
                                    Los cambios se guardaran para este idioma.
                                </AlertDescription>
                            </Alert>

                            <template v-if="currentTranslation">
                                <ModelsCollectionsAdminEditFields
                                    :editing-locale="editingLocale"
                                    :original-translations-map="
                                        originalTranslationsMap
                                    "
                                    :translations-map="translationsMap"
                                />
                            </template>
                            <template v-else>
                                <div class="flex flex-col space-y-6">
                                    <div class="space-y-2">
                                        <Skeleton class="h-[14px]" />
                                        <Skeleton class="h-9" />
                                    </div>
                                </div>
                                <div class="flex flex-col space-y-6">
                                    <div class="space-y-2">
                                        <Skeleton class="h-[14px]" />
                                        <Skeleton class="h-16" />
                                    </div>
                                </div>
                                <div class="flex flex-col space-y-6">
                                    <div class="space-y-2">
                                        <Skeleton class="h-[14px]" />
                                        <Skeleton class="h-16" />
                                    </div>
                                </div>
                            </template>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div
                                class="flex items-center gap-2 justify-between"
                            >
                                <CardTitle>
                                    Imagenes de la Coleccion ({{
                                        displayImages?.length
                                    }})
                                </CardTitle>
                                <div class="space-x-2 flex">
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        @click="handleOpenImagesUploadModal"
                                    >
                                        <Upload class="mr-2 size-4" />
                                        Subir Nueva
                                    </Button>
                                    <ModelsImagesSelectScroll
                                        :initial-selected="
                                            displayImages.map(
                                                (image) => image.id,
                                            )
                                        "
                                        @submit="handleImagesSelect"
                                    >
                                        <template #trigger>
                                            <Button variant="outline" size="sm">
                                                <Edit class="mr-2 size-4" />
                                                Editar
                                            </Button>
                                        </template>
                                    </ModelsImagesSelectScroll>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div
                                class="grid md:grid-cols-2 lg:grid-cols-3 gap-4"
                            >
                                <template v-if="displayImages.length !== 0">
                                    <template
                                        v-for="(image, index) in displayImages"
                                        :key="image.id"
                                    >
                                        <GenericContextMenuRoot
                                            :items="
                                                contextMenuItems[index] || []
                                            "
                                        >
                                            <template #trigger>
                                                <div
                                                    class="aspect-square group overflow-hidden rounded-lg border-2 hover:cursor-pointer"
                                                    :class="[
                                                        {
                                                            'border-purple-600 ring-2 ring-purple-200':
                                                                index === 0,
                                                        },
                                                    ]"
                                                >
                                                    <NuxtImg
                                                        :src="image.image"
                                                        class="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                                                    />
                                                </div>
                                            </template>
                                        </GenericContextMenuRoot>
                                    </template>
                                </template>
                                <template v-else>
                                    <Skeleton
                                        v-for="_ in allImages"
                                        :key="_.id"
                                        class="w-full aspect-square"
                                    />
                                </template>
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <div class="flex items-center justify-between">
                                <CardTitle class="flex items-center">
                                    <Package
                                        class="mr-2 size-5 text-purple-600"
                                    />
                                    Productos en la coleccion
                                </CardTitle>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    @click="handleProductModal"
                                >
                                    <Plus class="mr-2 size-4" />
                                    Agregar Productos
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <PaginationRoot
                                :items="products"
                                index="id"
                                :page-size="() => productMeta.pageSize"
                                :total-pages="() => productMeta.totalPages"
                                class="space-y-4"
                                @load-page="loadPage"
                            >
                                <template #item="{ $item }">
                                    <ModelsCollectionsAdminProductCard
                                        :product="$item"
                                        @handle-delete="
                                            confirmation.show({
                                                action: () =>
                                                    deleteProduct($item.id),
                                            })
                                        "
                                    />
                                </template>
                            </PaginationRoot>
                        </CardContent>
                    </Card>
                </div>

                <div class="space-y-6">
                    <ModelsCollectionsAdminEditFieldsActionsCard
                        :id="id"
                        :has-changes="hasChanges"
                        @click="handleUpdate()"
                    />

                    <Card>
                        <CardHeader>
                            <CardTitle>Estado y Configuracion</CardTitle>
                        </CardHeader>
                        <CardContent class="space-y-6">
                            <ModelsCollectionsAdminStatusSelect
                                v-model="selectedStatus"
                            />

                            <Separator />

                            <div class="flex items-center justify-between">
                                <div class="space-y-1">
                                    <Label>Coleccion Destacada</Label>
                                    <p class="text-sm text-gray-500">
                                        Aparecera en la pagina principal
                                    </p>
                                </div>
                                <Switch />
                            </div>

                            <Separator />

                            <div class="space-y-2">
                                <Label for="active-until">Activa Hasta</Label>
                                <Input
                                    v-model="activeUntil"
                                    name="active-until"
                                    type="date"
                                />
                                <p class="text-sm text-gray-500">
                                    Dejar vacio para que no expire
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    </div>
</template>
