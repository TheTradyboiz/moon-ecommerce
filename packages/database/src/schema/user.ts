/* eslint-disable ts/no-use-before-define */
import { relations, sql } from "drizzle-orm";
import {
    boolean,
    integer,
    pgEnum,
    pgTable,
    serial,
    text,
    timestamp,
    uniqueIndex,
    varchar,
} from "drizzle-orm/pg-core";
import {
    collectionsRatings,
    orders,
    productsFavorites,
    productsRatings,
    shoppingBag,
    socketUsers,
} from "./index";

export const userRole = pgEnum("user_role", ["user", "admin"]);

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    role: userRole("role").notNull().default("user"),
    email: varchar("email", { length: 255 }).unique().notNull(),
    passwordHash: text("password_hash").notNull(),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }),
    phone: varchar("phone", { length: 20 }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .defaultNow()
        .$onUpdateFn(() => new Date())
        .notNull(),
});

export const usersRelations = relations(users, ({ many, one }) => ({
    address: many(userAddresses),
    shoppingBag: one(shoppingBag),
    orders: many(orders),
    socket: many(socketUsers),
    collectionsRatings: many(collectionsRatings),
    productsRatings: many(productsRatings),
    favorites: many(productsFavorites),
}));

// ! --------------------------------------------------------------------------------------------|>

export const userAddresses = pgTable(
    "user_addresses",
    {
        id: serial("id").primaryKey(),
        userId: integer("user_id")
            .notNull()
            .references(() => users.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        firstName: varchar("first_name", { length: 100 }).notNull(),
        lastName: varchar("last_name", { length: 100 }),
        company: varchar("company", { length: 100 }),
        addressLine: varchar("address_line", { length: 255 }).notNull(),
        complementaryAddressLine: text("complementary_address_line"),
        city: varchar("city", { length: 100 }).notNull(),
        state: varchar("state", { length: 100 }).notNull(),
        postalCode: varchar("postal_code", { length: 20 }),
        country: varchar("country", { length: 100 }).notNull(),
        phone: varchar("phone", { length: 20 }).notNull(),
        isDefault: boolean("is_default").default(false).notNull(),
        createdAt: timestamp("created_at", { withTimezone: true })
            .defaultNow()
            .notNull(),
        updatedAt: timestamp("updated_at", { withTimezone: true })
            .defaultNow()
            .$onUpdateFn(() => new Date())
            .notNull(),
    },
    table => [
        uniqueIndex("user_addresses_default_idx")
            .on(table.userId)
            .where(sql`${table.isDefault} = true`),
    ],
);

export const userAddressesRelations = relations(userAddresses, ({ one }) => ({
    user: one(users, {
        fields: [userAddresses.userId],
        references: [users.id],
    }),
}));
