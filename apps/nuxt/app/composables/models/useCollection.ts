export default function (
    id: MaybeRefOrGetter<Models.Collection.Base["id"]>,
    options?: { key?: string },
) {
    const context = options?.key || "default";
    const key = `collection:${id}:${context}:${CONSTANTS.COMPONENTS.PRODUCTS.PAGINATION.PAGE_SIZE}`;
    const collectionId = computed(() => toValue(id));

    const { locale } = useI18n();

    const productMeta = useState<Models.PaginationMeta>(
        `${key}:product:meta`,
        () => ({
            page: 1,
            pageSize: CONSTANTS.COMPONENTS.PRODUCTS.PAGINATION.PAGE_SIZE,
            total: 0,
            totalPages: 0,
        }),
    );
    const products = useState<Models.Product.CardProduct[]>(
        `${key}:products`,
        () => [],
    );

    const {
        data: collection,
        status,
        refresh,
        clear,
    } = useLazyFetch(`/api/data/collections/${collectionId.value}`, {
        method: "get",
        key,
    });

    const localizedData = computed(() => {
        if (!collection.value)
            return;

        const translation = collection.value.data.translations.find(
            t => t.locale === locale.value,
        );

        if (!translation)
            return;

        return translation;
    });

    const allImages = computed<Models.Image.Base[]>(() => {
        if (!collection.value)
            return [];

        const imageList: Models.Image.Base[] = [];

        if (collection.value.data.mainImage?.image) {
            const { id, image, createdAt }
                = collection.value.data.mainImage.image;

            imageList.push({
                id,
                image: image as Branded.Base64,
                createdAt: new Date(createdAt),
            });
        }

        imageList.push(
            ...collection.value.data.images
                .map(d => d.image)
                .map(image => ({
                    id: image.id,
                    image: image.image as Branded.Base64,
                    createdAt: new Date(image.createdAt),
                })),
        );

        return imageList;
    });

    const mainImage = computed<Models.Image.Base | undefined>(
        () => allImages.value[0],
    );

    const images = computed<Models.Image.Base[]>(() => {
        return allImages.value.slice(1);
    });

    function loadPage(page: number) {
        $fetch(`/api/data/collections/${collectionId.value}/products`, {
            query: {
                page,
                pageSize: CONSTANTS.COMPONENTS.PRODUCTS.PAGINATION.PAGE_SIZE,
            },
        })
            .then((response) => {
                if (response.code !== "products-sent")
                    return;

                const allProducts = [
                    ...products.value,
                    ...response.data.map((product) => {
                        return {
                            ...product,
                            discount: Number(product.discount),
                            updatedAt: new Date(product.updatedAt),
                            createdAt: new Date(product.createdAt),
                            categories: product.categories.map(category => ({
                                ...category,
                                createdAt: new Date(category.createdAt),
                            })),
                            translations: product.translations.map(
                                translation => ({
                                    ...translation,
                                    specs: translation.specs as Models.Product.Specs.Union[],
                                }),
                            ),
                            mainImage: {
                                ...product.mainImage,
                                createdAt: new Date(
                                    product.mainImage.createdAt,
                                ),
                            },
                        } satisfies Models.Product.CardProduct;
                    }),
                ];

                const uniqueProducts = Array.from(
                    new Map(
                        allProducts.map(product => [product.id, product]),
                    ).values(),
                );

                products.value = uniqueProducts;
                productMeta.value = response.meta;
            })
            .catch(error => console.error(error));
    }

    return {
        collection,
        localizedData,
        refresh,
        clear,
        status,
        mainImage,
        images,
        allImages,
        products,
        productMeta,
        loadPage,
    };
}
