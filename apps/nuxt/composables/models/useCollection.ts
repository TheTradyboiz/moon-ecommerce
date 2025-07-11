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
    const key = `collection:${id}:${pageSize}`;

    const { locale } = useI18n();

    const productMeta = useState<ProductMeta | null>(
        `${key}:product:meta`,
        () => null,
    );
    const products = useState<ProductResponse[]>(`${key}:products`, () => []);

    const { data: collection } = useFetch(`/api/data/collections/${id}`, {
        method: "get",
        key,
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

    const parsedProducts = computed<Models.Product.CardProduct[] | undefined>(
        () => {
            if (!products.value.length) return;

            return products.value.map<Models.Product.CardProduct>(
                (product) => ({
                    ...product,
                    categories: product.categories.map((category) => ({
                        ...category,
                        createdAt: new Date(category.createdAt),
                        translations: category.translations.map(
                            (translation) => ({
                                ...translation,
                            }),
                        ),
                    })),
                    ratings: { ...product.ratings },
                    translations: product.translations.map((translation) => ({
                        ...translation,
                        specs: translation.specs as Models.Product.Specs.Union[],
                    })),
                    mainImage: {
                        ...product.mainImage,
                        createdAt: new Date(product.mainImage.createdAt),
                    },
                    discount: currency(product.discount),
                    fullPrice: currency(product.fullPrice),
                    createdAt: new Date(product.createdAt),
                    updatedAt: new Date(product.updatedAt),
                }),
            );
        },
    );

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
        parsedProducts,
        allImages,
    };
}
