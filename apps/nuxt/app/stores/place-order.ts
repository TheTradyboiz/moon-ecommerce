interface State {
    addressId: Models.User.Address.Select["id"] | null;
}

export const usePlaceOrderStore = defineStore("place-order:store", {
    state(): State {
        return {
            addressId: null,
        };
    },
});
