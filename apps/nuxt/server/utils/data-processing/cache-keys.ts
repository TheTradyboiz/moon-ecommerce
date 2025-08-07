export const CACHE_KEYS = {
    GET_COLLECTIONS: () => `get_collections`,
    GET_COLLECTIONS_ID: (id: string) => `get_collections_id_${id}`,
    GET_COLLECTIONS_ID_PRODUCTS: (id: string, page: string, pageSize: string) =>
        `get_collections_id_${id}_products_${page}__${pageSize}`,
    GET_ORDERS_ID: (id: string) => `get_orders_id_${id}`,
    GET_PRODUCTS_ID: (id: string) => `get_products_id_${id}`,
    GET_IMAGE_ID: (id: string, preset: Models.Image.Preset) =>
        `get_image_id_${id}__${preset}`,
};

export const CACHE = {
    async Invalidate(
        base: string = "cache",
        type: "handlers" | "functions" = "handlers",
        key: string,
    ) {
        const cacheStorage = useStorage(base);
        const cacheKey = `nitro:${type}:_:${key}.json`;
        const hastItem = await cacheStorage.hasItem(cacheKey);

        if (hastItem)
            await cacheStorage.removeItem(cacheKey);
    },
};
