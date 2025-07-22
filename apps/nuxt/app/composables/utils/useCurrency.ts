import currency from "currency.js";
import type { Options } from "currency.js";

const currencyConfigs: Record<Models.Currency.Types, Options> = {
    COP: {
        symbol: "COP",
        separator: ".",
        decimal: ",",
        precision: 0,
        pattern: "! #",
    },
    USD: {
        symbol: "USD",
        separator: ",",
        decimal: ".",
        precision: 2,
        pattern: "! #",
    },
} as const;

export default function (
    value: string | number,
    currencyCode?: Models.Currency.Types,
) {
    const parsedValue = typeof value === "string" ? Number(value) : value;

    switch (currencyCode ?? "USD") {
        case "COP":
            return currency(
                parsedValue,
                currencyConfigs["COP"],
            ) as Branded.Currency.COP;

        case "USD":
        default:
            return currency(
                parsedValue,
                currencyConfigs["USD"],
            ) as Branded.Currency.USD;
    }
}
