interface State {
    byId: boolean;
    byTranslation: boolean;
    byStatus: boolean;
}

export const useOrderFiltersStore = defineStore("order-filter:store", {
    state(): State {
        return {
            byId: true,
            byTranslation: true,
            byStatus: true,
        };
    },
});
