/**
 * TODO
 * 
 * Separate this into different modules
 * 
 */

import { relations } from "drizzle-orm";
import {
    pgTable,
    pgEnum,
    serial,
    text,
    varchar,
    integer,
    boolean,
    timestamp,
    primaryKey,
    jsonb,
    customType,
    uniqueIndex,
    decimal,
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
    firstName: varchar("first_name", { length: 100 }).notNull(),
    lastName: varchar("last_name", { length: 100 }),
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

export const userAddresses = pgTable(
    "user_addresses",
    {
        id: serial("id").primaryKey(),
        userId: integer("user_id").references(() => users.id, {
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
            .$onUpdateFn(() => new Date())
            .notNull(),
    },
    (table) => [
        uniqueIndex("user_addresses_default_idx").on(
            table.userId,
            table.isDefault,
        ),
    ],
);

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

export const imagesRelations = relations(images, ({ many }) => ({
    products: many(productImages),
}));

// ! ---------------------------------------------------------------------|>

export const productStatus = pgEnum("product_status", [
    "in-stock",
    "out-stock",
    "soon",
    "active",
]);

export const products = pgTable("products", {
    id: serial("id").primaryKey(),
    price: decimal("price", { precision: 10, scale: 2 }).notNull(),
    currency: varchar("currency", { length: 3 }).default("COP").notNull(),
    sku: text("sku").notNull(),
    status: productStatus("status").default("active").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .$onUpdateFn(() => new Date())
        .notNull(),
});

export const productsRelations = relations(products, ({ many }) => ({
    translations: many(productsTranslations),
    images: many(productImages),
    categories: many(productCategories),
}));

export const productsTranslations = pgTable("product_translations", {
    id: serial("id").primaryKey(),
    locale: varchar("locale", { length: 5 }).notNull(),
    productId: integer("product_id").references(() => products.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
    }),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    specs: jsonb("specs"),
});

export const productsTranslationsRelations = relations(
    productsTranslations,
    ({ one }) => ({
        product: one(products, {
            fields: [productsTranslations.productId],
            references: [products.id],
        }),
    }),
);

export const productImages = pgTable(
    "product_images",
    {
        productId: integer("product_id")
            .notNull()
            .references(() => products.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        imageId: integer("image_id")
            .notNull()
            .references(() => images.id, {
                onUpdate: "cascade",
                onDelete: "cascade",
            }),
    },
    (table) => [primaryKey({ columns: [table.productId, table.imageId] })],
);

export const productImagesRelations = relations(productImages, ({ one }) => ({
    product: one(products, {
        fields: [productImages.productId],
        references: [products.id],
    }),
    image: one(images, {
        fields: [productImages.imageId],
        references: [images.id],
    }),
}));

export const productCategories = pgTable(
    "product_categories",
    {
        productId: integer("product_id")
            .notNull()
            .references(() => products.id),
        categoryId: integer("category_id")
            .notNull()
            .references(() => categories.id),
    },
    (table) => [primaryKey({ columns: [table.productId, table.categoryId] })],
);

export const productCategoriesRelations = relations(
    productCategories,
    ({ one }) => ({
        product: one(products, {
            fields: [productCategories.productId],
            references: [products.id],
        }),
        category: one(categories, {
            fields: [productCategories.categoryId],
            references: [categories.id],
        }),
    }),
);

// ! ---------------------------------------------------------------------|>

export const categories = pgTable("categories", {
    id: serial("id").primaryKey(),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
    products: many(productCategories),
}));

export const categoriesTranslations = pgTable("categories_translations", {
    id: serial("id").primaryKey(),
    categoryId: integer("category_id").references(() => categories.id, {
        onDelete: "cascade",
        onUpdate: "cascade",
    }),
    locale: varchar("locale", { length: 5 }).notNull(),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
});

export const categoriesTranslationsRelations = relations(
    categoriesTranslations,
    ({ one }) => ({
        categories: one(categories, {
            fields: [categoriesTranslations.categoryId],
            references: [categories.id],
        }),
    }),
);
