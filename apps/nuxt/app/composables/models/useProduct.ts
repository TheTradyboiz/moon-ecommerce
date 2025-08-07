import currency from "currency.js";

export default function ({ id }: Pick<Models.Product.Base, "id">) {
    const { locale } = useI18n();

    const { data: product } = useFetch(`/api/data/products/${id}`, {
        method: "get",
        key: "use-products:get",
    });

    const parsedProduct = computed(() => {
        if (!product.value)
            return;

        return {
            ...product.value.data,
            fullPrice: currency(product.value.data.fullPrice),
            discount: currency(product.value.data.discount),
            createdAt: new Date(product.value.data.createdAt),
            updatedAt: new Date(product.value.data.updatedAt),
        };
    });

    const allImages = computed<Models.Image.Base[] | undefined>(() => {
        if (!parsedProduct.value)
            return;

        const imageList: Models.Image.Base[] = [];

        if (parsedProduct.value.mainImage) {
            const { id, image, createdAt } = parsedProduct.value.mainImage;

            imageList.push({
                id,
                image: image as Branded.Base64,
                createdAt: new Date(createdAt),
            });
        }

        imageList.push(
            ...parsedProduct.value.images.map(image => ({
                ...image,
                image: image.image as Branded.Base64,
                createdAt: new Date(image.createdAt),
            })),
        );

        return imageList;
    });

    const mainImage = computed<Models.Image.Base | undefined>(() => {
        if (!allImages.value)
            return;
        return allImages.value[0];
    });

    const images = computed<Models.Image.Base[] | undefined>(() => {
        if (!allImages.value)
            return;
        return allImages.value.slice(1);
    });

    const localizedCategories = computed<
        Models.Category.Localized[] | undefined
    >(() => {
        if (!parsedProduct.value)
            return;

        return parsedProduct.value.categories
            .map((category) => {
                const translation = category.translations.find(
                    t => t.locale === locale.value,
                );

                if (!translation)
                    return undefined;

                return {
                    ...category,
                    translations: { ...translation },
                    createdAt: new Date(category.createdAt),
                };
            })
            .filter(category => category !== undefined);
    });

    const localizedData = computed<Models.Product.Translation.Base | undefined>(
        () => {
            if (!parsedProduct.value)
                return;

            const translation = parsedProduct.value.translations.find(
                t => t.locale === locale.value,
            );

            if (!translation)
                return;

            return {
                ...translation,
                specs: translation.specs as Models.Product.Specs.Union[],
            };
        },
    );

    return {
        product: parsedProduct,
        mainImage,
        images,
        allImages,
        localizedCategories,
        localizedData,
    };
}
