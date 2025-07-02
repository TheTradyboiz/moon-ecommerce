export default function (id: Models.Collection["id"]) {
    const { locale } = useI18n();

    const { data } = useFetch(`/api/data/collections/${id}`, {
        method: "get",
    });

    const localizedData = computed(() => {
        if (!data.value) return;

        const translation = data.value.data.translations.find(
            (t) => t.locale === locale.value,
        );

        if (!translation) return;

        return translation;
    });

    const allImages = computed<Models.Image[] | undefined>(() => {
        if (!data.value) return;

        const imageList: Models.Image[] = [];

        if (data.value.data.mainImage?.image) {
            const { id, image, createdAt } = data.value.data.mainImage.image;

            imageList.push({
                id,
                image: image as Branded.Base64,
                createdAt: new Date(createdAt),
            });
        }

        imageList.push(
            ...data.value.data.images
                .map((d) => d.image)
                .map((image) => ({
                    id: image.id,
                    createdAt: new Date(image.createdAt),
                    image: image.image as Branded.Base64,
                })),
        );

        return imageList;
    });

    const mainImage = computed<Models.Image | undefined>(
        () => allImages.value?.[0],
    );
    const images = computed<Models.Image[] | undefined>(() => {
        if (!allImages.value) return;
        return allImages.value.slice(1);
    });

    return {
        data,
        localizedData,
        mainImage,
        images,
    };
}
