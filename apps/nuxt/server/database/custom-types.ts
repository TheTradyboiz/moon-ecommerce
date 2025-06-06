import { customType } from "drizzle-orm/pg-core";

export const bytea = customType<{ data: Buffer }>({
    dataType() {
        return "bytea";
    },
    toDriver(value) {
        return value;
    },
    fromDriver(value: unknown) {
        if (!(value instanceof Buffer)) throw new Error("conversion error");

        return value;
    },
});
