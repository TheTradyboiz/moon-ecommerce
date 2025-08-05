import { relations, sql } from "drizzle-orm";
import { pgTable, integer, check, primaryKey } from "drizzle-orm/pg-core";
import { collections, products, users } from "./index";

export const collectionsRatings = pgTable(
    "collections_ratings",
    {
        collectionId: integer("collection_id")
            .notNull()
            .references(() => collections.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        userId: integer("user_id")
            .notNull()
            .references(() => users.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        value: integer("value").notNull(),
    },
    (table) => [
        primaryKey({ columns: [table.collectionId, table.userId] }),
        check(
            "value_in_range",
            sql` ${table.value} >= 1 AND ${table.value} <= 5`,
        ),
    ],
);

export const collectionsRatingsRelations = relations(
    collectionsRatings,
    ({ one }) => ({
        collection: one(collections, {
            fields: [collectionsRatings.collectionId],
            references: [collections.id],
        }),
        user: one(users, {
            fields: [collectionsRatings.userId],
            references: [users.id],
        }),
    }),
);

export const productsRatings = pgTable(
    "products_ratings",
    {
        productId: integer("product_id")
            .notNull()
            .references(() => products.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        userId: integer("user_id")
            .notNull()
            .references(() => users.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        value: integer("value").notNull(),
    },
    (table) => [
        primaryKey({ columns: [table.productId, table.userId] }),
        check(
            "value_in_range",
            sql` ${table.value} >= 1 AND ${table.value} <= 5`,
        ),
    ],
);

export const productsRatingsRelations = relations(
    productsRatings,
    ({ one }) => ({
        product: one(products, {
            fields: [productsRatings.productId],
            references: [products.id],
        }),
        user: one(users, {
            fields: [productsRatings.userId],
            references: [users.id],
        }),
    }),
);
