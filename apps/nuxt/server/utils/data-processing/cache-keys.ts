export const CACHE_KEYS = {
    GET_COLLECTIONS: () => `get_collections`,
    GET_COLLECTIONS_ID: (id: string) => `get_collections_id_${id}`,
    GET_COLLECTIONS_ID_PRODUCTS: (id: string, page: string, pageSize: string) =>
        `get_collections_id_${id}_products_${page}__${pageSize}`,
    GET_ORDERS_ID: (id: string) => `get_orders_id_${id}`,
    GET_PRODUCTS_ID: (id: string) => `get_products_id_${id}`,
};

export const CACHE = {
    async Invalidate(key: string) {
        const cacheStorage = useStorage("cache");
        const cacheKey = `nitro:handlers:_:${key}.json`;
        const hastItem = await cacheStorage.hasItem(cacheKey);

        if (hastItem) await cacheStorage.removeItem(cacheKey);
    },
};
