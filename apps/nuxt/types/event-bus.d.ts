declare global {
    namespace EventBus {
        type Events = {
            "images:deleted": { id: Models.Image["id"] };
            "images:refresh";
        };
    }
}

export {};
