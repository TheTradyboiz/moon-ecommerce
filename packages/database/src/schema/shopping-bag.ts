/* eslint-disable ts/no-use-before-define */
import { relations } from "drizzle-orm";
import {
    integer,
    pgTable,
    primaryKey,
    serial,
    timestamp,
    uniqueIndex,
} from "drizzle-orm/pg-core";
import { products, users } from "./index";

// ! --------------------------------------------------------------------------------------------|>

export const shoppingBag = pgTable(
    "shopping_bag",
    {
        id: serial("id").primaryKey(),
        userId: integer("user_id")
            .notNull()
            .references(() => users.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        createdAt: timestamp("created_at", { withTimezone: true })
            .defaultNow()
            .notNull(),
    },
    table => [uniqueIndex("shopping_bag_unique_user_id").on(table.userId)],
);

export const shoppingBagRelations = relations(shoppingBag, ({ one, many }) => ({
    user: one(users, {
        fields: [shoppingBag.userId],
        references: [users.id],
    }),
    products: many(shoppingBagProducts),
}));

// ! --------------------------------------------------------------------------------------------|>

export const shoppingBagProducts = pgTable(
    "shopping_bag_products",
    {
        shoppingBagId: integer("shopping_bag_id")
            .notNull()
            .references(() => shoppingBag.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),

        productId: integer("product_id")
            .notNull()
            .references(() => products.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        quantity: integer("quantity").notNull().default(1),
        createdAt: timestamp("created_at", { withTimezone: true })
            .defaultNow()
            .notNull(),
        updatedAt: timestamp("updated_at", { withTimezone: true })
            .defaultNow()
            .$onUpdateFn(() => new Date())
            .notNull(),
    },
    table => [
        primaryKey({ columns: [table.shoppingBagId, table.productId] }),
    ],
);

export const shoppingBagProductsRelations = relations(
    shoppingBagProducts,
    ({ one }) => ({
        shoppingBag: one(shoppingBag, {
            fields: [shoppingBagProducts.shoppingBagId],
            references: [shoppingBag.id],
        }),
        product: one(products, {
            fields: [shoppingBagProducts.productId],
            references: [products.id],
        }),
    }),
);
