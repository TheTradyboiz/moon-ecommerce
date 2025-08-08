/* eslint-disable ts/no-use-before-define */
import { relations } from "drizzle-orm";
import {
    boolean,
    integer,
    pgEnum,
    pgTable,
    primaryKey,
    serial,
    text,
    timestamp,
    varchar,
} from "drizzle-orm/pg-core";
import { collectionsRatings, images, products } from "./index";

// ! --------------------------------------------------------------------------------------------|>

export const collectionStatus = pgEnum("collection_status", [
    "active",
    "inactive",
    "soon",
]);

export const collections = pgTable("collections", {
    id: serial("id").primaryKey(),
    status: collectionStatus("status").notNull().default("active"),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .defaultNow()
        .$onUpdateFn(() => new Date())
        .notNull(),
    activeUntil: timestamp("active_until", { withTimezone: true }),
});

export const collectionsRelations = relations(collections, ({ many }) => ({
    translations: many(collectionsTranslations),
    products: many(collectionsProducts),
    banners: many(collectionsBanners),
    ratings: many(collectionsRatings),
}));

// ! --------------------------------------------------------------------------------------------|>

export const collectionsTranslations = pgTable("collections_translations", {
    id: serial("id").primaryKey(),
    locale: varchar("locale", { length: 5 }).notNull(),
    collectionId: integer("collection_id")
        .notNull()
        .references(() => collections.id, {
            onDelete: "cascade",
            onUpdate: "cascade",
        }),
    name: varchar("name", { length: 255 }).notNull(),
    description: text("description"),
    longDescription: text("long_description"),
});

export const collectionTranslationsRelations = relations(
    collectionsTranslations,
    ({ one }) => ({
        collection: one(collections, {
            fields: [collectionsTranslations.collectionId],
            references: [collections.id],
        }),
    }),
);

// ! --------------------------------------------------------------------------------------------|>

export const collectionsProducts = pgTable(
    "collection_products",
    {
        collectionId: integer("collection_id")
            .notNull()
            .references(() => collections.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        productId: integer("product_id")
            .notNull()
            .references(() => products.id, {
                onUpdate: "cascade",
                onDelete: "cascade",
            }),
    },
    table => [primaryKey({ columns: [table.collectionId, table.productId] })],
);

export const collectionsProductsRelations = relations(
    collectionsProducts,
    ({ one }) => ({
        collection: one(collections, {
            fields: [collectionsProducts.collectionId],
            references: [collections.id],
        }),
        product: one(products, {
            fields: [collectionsProducts.productId],
            references: [products.id],
        }),
    }),
);

// ! --------------------------------------------------------------------------------------------|>

export const collectionsBanners = pgTable(
    "collection_banners",
    {
        collectionId: integer("collection_id")
            .notNull()
            .references(() => collections.id, {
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
    table => [primaryKey({ columns: [table.collectionId, table.imageId] })],
);

export const collectionsBannersRelations = relations(
    collectionsBanners,
    ({ one }) => ({
        collection: one(collections, {
            fields: [collectionsBanners.collectionId],
            references: [collections.id],
        }),
        image: one(images, {
            fields: [collectionsBanners.imageId],
            references: [images.id],
        }),
    }),
);
