import { relations } from "drizzle-orm";
import {
    pgTable,
    PgEnum,
    serial,
    text,
    varchar,
    integer,
    timestamp,
    PrimaryKey,
    jsonb,
    customType,
} from "drizzle-orm/pg-core";

// + ---------------------------------------------------------------------|>

const bytea = customType<{ data: Buffer }>({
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

// ! ---------------------------------------------------------------------|>

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    email: varchar("email", { length: 255 }).unique().notNull(),
    passwordHash: text("password_hash").notNull(),
    firstName: varchar("first_name", { length: 255 }).notNull(),
    lastName: varchar("last_name", { length: 255 }),
    phone: varchar("phone", { length: 20 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("varchar", { withTimezone: true })
        .$onUpdateFn(() => new Date())
        .notNull(),
});

export const usersRelations = relations(users, ({ many }) => ({
    address: many(userAddresses),
}));

// ! ---------------------------------------------------------------------|>

export const userAddresses = pgTable("user_addresses", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").references(() => users.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
    }),
});

export const userAddressesRelations = relations(userAddresses, ({ one }) => ({
    user: one(users, {
        fields: [userAddresses.userId],
        references: [users.id],
    }),
}));

// ! ---------------------------------------------------------------------|>

export const images = pgTable("images", {
    id: serial("id").primaryKey(),
    image: bytea("image").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const imagesRelations = relations(images, () => ({}));

// ! ---------------------------------------------------------------------|>
