import type { InternalApi } from "nitropack";

type Meta = InternalApi["/api/data/images"]["get"]["meta"];

export default function (pageSize: number = 10) {
    const images = useState<Models.Image.Base[]>("images", () => []);
    const meta = useState<Meta | null>("images:meta", () => null);

    const hasNext = computed(() => {
        if (!meta.value) return;
        return meta.value.page < meta.value.totalPages;
    });

    const hasPrevious = computed(() => {
        if (!meta.value) return;
        return meta.value.page > 1;
    });

    function loadPage(page: number) {
        return $fetch("/api/data/images", {
            method: "GET",
            query: { page, pageSize },
        })
            .then((response) => {
                if (response.code !== "images-sent") return;

                meta.value = response.meta;

                const allImages = [
                    ...images.value,
                    ...response.data.map((image) => ({
                        ...image,
                        createdAt: new Date(image.createdAt),
                    })),
                ];

                const uniqueImages = Array.from(
                    new Map(
                        allImages.map((image) => [image.id, image]),
                    ).values(),
                );

                images.value = uniqueImages;
            })
            .catch((error) => console.error(error));
    }

    function refresh() {
        if (!meta.value) return;
        return loadPage(meta.value.page);
    }

    return {
        loadPage,
        refresh,
        hasNext,
        hasPrevious,
        images,
        meta,
    };
}
