import { relations, sql } from "drizzle-orm";
import {
    pgTable,
    serial,
    varchar,
    text,
    timestamp,
    integer,
    boolean,
    uniqueIndex,
    pgEnum,
} from "drizzle-orm/pg-core";
import {
    shoppingBag,
    orders,
    socketUsers,
    collectionsRatings,
    productsRatings,
    productsFavorites,
} from "./index";

export const userRole = pgEnum("user_role", ["user", "admin"]);

export const users = pgTable("user", {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    emailVerified: boolean("email_verified")
        .$defaultFn(() => false)
        .notNull(),
    createdAt: timestamp("created_at")
        .$defaultFn(() => new Date())
        .notNull(),
    updatedAt: timestamp("updated_at")
        .$defaultFn(() => new Date())
        .notNull(),
});

export const sessions = pgTable("session", {
    id: text("id").primaryKey(),
    expiresAt: timestamp("expires_at").notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at").notNull(),
    updatedAt: timestamp("updated_at").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
});

export const accounts = pgTable("account", {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at").notNull(),
    updatedAt: timestamp("updated_at").notNull(),
});

export const verification = pgTable("verification", {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    createdAt: timestamp("created_at").$defaultFn(() => new Date()),
    updatedAt: timestamp("updated_at").$defaultFn(() => new Date()),
});

export const usersRelations = relations(users, ({ many, one }) => ({
    information: one(usersInformation),
    address: many(userAddresses),
    shoppingBag: one(shoppingBag),
    orders: many(orders),
    socket: many(socketUsers),
    collectionsRatings: many(collectionsRatings),
    productsRatings: many(productsRatings),
    favorites: many(productsFavorites),
}));

// ! --------------------------------------------------------------------------------------------|>

export const usersInformation = pgTable("users_information", {
    id: serial("id").primaryKey(),
    userId: text("user_id")
        .notNull()
        .unique()
        .references(() => users.id, {
            onDelete: "cascade",
            onUpdate: "cascade",
        }),
    role: userRole("role").notNull().default("user"),
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }),
    phone: varchar("phone", { length: 20 }).notNull(),
});

export const usersInformationRelations = relations(
    usersInformation,
    ({ one }) => ({
        user: one(users, {
            fields: [usersInformation.userId],
            references: [users.id],
        }),
    }),
);

// ! --------------------------------------------------------------------------------------------|>

export const userAddresses = pgTable(
    "user_addresses",
    {
        id: serial("id").primaryKey(),
        userId: text("user_id")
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
    (table) => [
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
