import type { InternalApi } from "nitropack";
import currency from "currency.js";

type ProductMeta =
    InternalApi["/api/data/collections/:id/products"]["get"]["meta"];

type ProductResponse = ArrayType<
    InternalApi["/api/data/collections/:id/products"]["get"]["data"]
>;

export default function (
    id: Models.Collection.Base["id"],
    pageSize: number = 10,
) {
    const { locale } = useI18n();

    const productMeta = useState<ProductMeta | null>(() => null);
    const products = useState<ProductResponse[]>(() => []);

    const { data: collection } = useFetch(`/api/data/collections/${id}`, {
        method: "get",
    });

    const localizedData = computed(() => {
        if (!collection.value) return;

        const translation = collection.value.data.translations.find(
            (t) => t.locale === locale.value,
        );

        if (!translation) return;

        return translation;
    });

    const allImages = computed<Models.Image.Base[] | undefined>(() => {
        if (!collection.value) return;

        const imageList: Models.Image.Base[] = [];

        if (collection.value.data.mainImage?.image) {
            const { id, image, createdAt } =
                collection.value.data.mainImage.image;

            imageList.push({
                id,
                image: image as Branded.Base64,
                createdAt: new Date(createdAt),
            });
        }

        imageList.push(
            ...collection.value.data.images
                .map((d) => d.image)
                .map((image) => ({
                    id: image.id,
                    createdAt: new Date(image.createdAt),
                    image: image.image as Branded.Base64,
                })),
        );

        return imageList;
    });

    const mainImage = computed<Models.Image.Base | undefined>(
        () => allImages.value?.[0],
    );
    const images = computed<Models.Image.Base[] | undefined>(() => {
        if (!allImages.value) return;
        return allImages.value.slice(1);
    });

    const localizedProducts = computed<
        Models.Collection.LocalizedCollectionProduct[] | undefined
    >(() => {
        if (!products.value.length) return;

        return products.value
            .map<Models.Collection.LocalizedCollectionProduct | undefined>(
                (product) => {
                    const translations: Models.Product.Translation | undefined =
                        product.translations.find(
                            (t) => t.locale === locale.value,
                        );

                    if (!translations) return;

                    const categories: Models.Category.Localized[] =
                        product.categories
                            .map((category) => {
                                const translation = category.translations.find(
                                    (t) => t.locale === locale.value,
                                );

                                if (!translation) return;

                                return {
                                    ...category,
                                    createdAt: new Date(category.createdAt),
                                    translations: {
                                        name: translation.name,
                                        description: translation.description,
                                        locale: translation.locale,
                                    },
                                };
                            })
                            .filter((item) => item !== undefined);

                    return {
                        ...product,
                        categories,
                        translations,
                        mainImage: {
                            ...product.mainImage,
                            createdAt: new Date(product.mainImage.createdAt),
                        },
                        fullPrice: currency(product.fullPrice),
                        discount: currency(product.discount),
                        createdAt: new Date(product.createdAt),
                        updatedAt: new Date(product.updatedAt),
                    };
                },
            )
            .filter((p) => p !== undefined);
    });

    function loadPage(page: number) {
        $fetch(`/api/data/collections/${id}/products`, {
            query: { page, pageSize },
        })
            .then((response) => {
                if (response.code !== "products-sent") return;

                const allProducts = [...products.value, ...response.data];

                const uniqueProducts = Array.from(
                    new Map(
                        allProducts.map((product) => [product.id, product]),
                    ).values(),
                );

                products.value = uniqueProducts;
                productMeta.value = response.meta;
            })
            .catch((error) => console.error(error));
    }

    return {
        collection,
        localizedData,
        mainImage,
        images,
        loadPage,
        productMeta,
        products,
        localizedProducts,
    };
}
