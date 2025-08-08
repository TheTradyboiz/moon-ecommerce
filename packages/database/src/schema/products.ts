/* eslint-disable ts/no-use-before-define */
import { relations } from "drizzle-orm";
import {
    boolean,
    decimal,
    integer,
    jsonb,
    pgEnum,
    pgTable,
    primaryKey,
    serial,
    text,
    timestamp,
    varchar,
} from "drizzle-orm/pg-core";
import {
    collectionsProducts,
    images,
    ordersProducts,
    productsRatings,
    shoppingBagProducts,
    users,
} from "./index";

export const productStatus = pgEnum("product_status", [
    "in-stock",
    "out-stock",
    "soon",
]);

export const currency = pgEnum("currency", ["COP", "USD"]);

// ! --------------------------------------------------------------------------------------------|>

export const products = pgTable("products", {
    id: serial("id").primaryKey(),
    fullPrice: decimal("price", { precision: 10, scale: 2 }).notNull(),
    discount: decimal("discount", { precision: 3, scale: 2 })
        .notNull()
        .default("0"),
    currency: currency("currency").default("COP").notNull(),
    sku: text("sku").notNull(),
    status: productStatus("status").default("in-stock").notNull(),
    quantityInInventory: integer("quantity_in_inventory").notNull().default(1),
    reservedQuantity: integer("reserved_quantity").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .defaultNow()
        .$onUpdateFn(() => new Date())
        .notNull(),
});

export const productsRelations = relations(products, ({ many }) => ({
    collections: many(collectionsProducts),
    translations: many(productsTranslations),
    images: many(productImages),
    categories: many(productCategories),
    shoppingBag: many(shoppingBagProducts),
    orders: many(ordersProducts),
    ratings: many(productsRatings),
    favorites: many(productsFavorites),
}));

// ! --------------------------------------------------------------------------------------------|>

export const productsTranslations = pgTable("product_translations", {
    id: serial("id").primaryKey(),
    locale: varchar("locale", { length: 5 }).notNull(),
    productId: integer("product_id")
        .notNull()
        .references(() => products.id, {
            onDelete: "cascade",
            onUpdate: "cascade",
        }),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    longDescription: text("long_description"),
    specs: jsonb("specs").array(),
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

// ! --------------------------------------------------------------------------------------------|>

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
                onDelete: "restrict",
            }),
        isPrimary: boolean("is_primary").notNull().default(false),
    },
    table => [primaryKey({ columns: [table.productId, table.imageId] })],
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

// ! --------------------------------------------------------------------------------------------|>

export const categories = pgTable("categories", {
    id: serial("id").primaryKey(),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
});

export const categoriesRelations = relations(categories, ({ many }) => ({
    products: many(productCategories),
    translations: many(categoriesTranslations),
}));

// ! --------------------------------------------------------------------------------------------|>

export const categoriesTranslations = pgTable("categories_translations", {
    id: serial("id").primaryKey(),
    categoryId: integer("category_id")
        .notNull()
        .references(() => categories.id, {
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

// ! --------------------------------------------------------------------------------------------|>

export const productCategories = pgTable(
    "product_categories",
    {
        productId: integer("product_id")
            .notNull()
            .references(() => products.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        categoryId: integer("category_id")
            .notNull()
            .references(() => categories.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
    },
    table => [primaryKey({ columns: [table.productId, table.categoryId] })],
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

// ! --------------------------------------------------------------------------------------------|>

export const productsFavorites = pgTable(
    "products_saved",
    {
        productId: integer("product_id")
            .notNull()
            .references(() => products.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),

        userId: integer("user_id")
            .notNull()
            .references(() => users.id),
    },
    t => [primaryKey({ columns: [t.productId, t.userId] })],
);

export const productsFavoritesRelations = relations(
    productsFavorites,
    ({ one }) => ({
        product: one(products, {
            fields: [productsFavorites.productId],
            references: [products.id],
        }),
        user: one(users, {
            fields: [productsFavorites.userId],
            references: [users.id],
        }),
    }),
);
