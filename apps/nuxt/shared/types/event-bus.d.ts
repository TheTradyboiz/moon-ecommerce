declare global {
    namespace EventBus {
        interface Events {
            "images:deleted": { id: Models.Image.Base["id"] };
            "images:refresh";
            "shopping-bag:product-count:refresh";
            "shopping-bag:update";
            "user:address:refresh";
        }
    }
}

export { };
