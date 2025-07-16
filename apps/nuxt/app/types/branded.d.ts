import type currency from "currency.js";

declare global {
    declare const brand: unique symbol;

    type Brand<T, Brand extends string> = T & { [brand]: Brand };

    namespace Branded {
        type Base64 = Brand<string, "Base64">;
        type Email = Brand<string, "email">;

        namespace Currency {
            type COP = Brand<currency, "COP">;
            type USD = Brand<currency, "USD">;
        }
    }
}

export {};
