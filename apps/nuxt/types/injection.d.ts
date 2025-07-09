declare global {
    namespace Injection {
        type Keys = {
            "collection:id": Models.Collection.Base["id"];
            "product:id": Models.Product.Base["id"];
        };

        type Key = keyof Injection.Keys;
    }
}

export {};
