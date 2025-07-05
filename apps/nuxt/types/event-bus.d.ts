declare global {
    namespace EventBus {
        type Events = {
            "images:deleted": { id: Models.Image.Base["id"] };
            "images:refresh";
            "shopping-bag:product-count:refresh";
            "reload:open:modal";
        };
    }
}

export {};
