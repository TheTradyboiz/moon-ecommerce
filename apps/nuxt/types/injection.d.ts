declare global {
    namespace Injection {
        type Keys = {
            "collection:id": number;
        };

        type Key = keyof Injection.Keys;
    }
}

export {};
