/* eslint-disable ts/no-use-before-define */
import { relations } from "drizzle-orm";
import {
    decimal,
    integer,
    pgEnum,
    pgTable,
    primaryKey,
    serial,
    text,
    timestamp,
    varchar,
} from "drizzle-orm/pg-core";
import { products, users } from "./index";

// ! --------------------------------------------------------------------------------------------|>

export const orderStatus = pgEnum("order_status", [
    "pending",
    "processing",
    "shipped",
    "delivered",
    "cancelled",
    "refunded",
]);

export const orders = pgTable("orders", {
    id: serial("id").primaryKey(),
    userId: integer("user_id").references(() => users.id, {
        onUpdate: "cascade",
        onDelete: "set null",
    }),
    status: orderStatus("status").notNull().default("pending"),

    currency: varchar("currency", { length: 3 }).default("COP").notNull(),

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

    trackingNumber: varchar("tracking_number", { length: 100 }),
    shippingMethod: varchar("shipping_method", { length: 100 }),

    deliveredAt: timestamp("delivered_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
        .defaultNow()
        .notNull(),
    updatedAt: timestamp("updated_at")
        .defaultNow()
        .$onUpdateFn(() => new Date())
        .notNull(),
});

export const ordersRelations = relations(orders, ({ one, many }) => ({
    user: one(users, {
        fields: [orders.userId],
        references: [users.id],
    }),
    products: many(ordersProducts),
    annotationsTranslations: many(orderAnnotationsTranslations),
}));

export const orderAnnotationsTranslations = pgTable(
    "order_annotations_translations",
    {
        id: serial("id").primaryKey(),
        orderId: integer("order_id").references(() => orders.id, {
            onDelete: "cascade",
            onUpdate: "cascade",
        }),
        author: varchar("author", { length: 255 }).notNull(),
        title: varchar("title", { length: 255 }).notNull(),
        description: text("description"),
        locale: varchar("locale", { length: 5 }).notNull(),
        createdAt: timestamp("created_at", { withTimezone: true })
            .defaultNow()
            .notNull(),
    },
);

export const orderAnnotationsTranslationsRelations = relations(
    orderAnnotationsTranslations,
    ({ one }) => ({
        order: one(orders, {
            fields: [orderAnnotationsTranslations.orderId],
            references: [orders.id],
        }),
    }),
);

// ! --------------------------------------------------------------------------------------------|>

export const ordersProducts = pgTable(
    "orders_products",
    {
        orderId: integer("order_id")
            .notNull()
            .references(() => orders.id, {
                onUpdate: "cascade",
                onDelete: "cascade",
            }),
        productId: integer("product_id")
            .notNull()
            .references(() => products.id, {
                onUpdate: "cascade",
                onDelete: "cascade",
            }),
        priceAtTime: decimal("price_at_time", {
            precision: 10,
            scale: 2,
        }).notNull(),
        discountAtTime: decimal("discount_at_time", { precision: 3, scale: 2 })
            .notNull()
            .default("0"),
        quantity: integer("quantity").notNull().default(1),
        createdAt: timestamp("created_at", { withTimezone: true })
            .defaultNow()
            .notNull(),
    },
    table => [primaryKey({ columns: [table.orderId, table.productId] })],
);

export const ordersProductsRelations = relations(ordersProducts, ({ one }) => ({
    order: one(orders, {
        fields: [ordersProducts.orderId],
        references: [orders.id],
    }),
    product: one(products, {
        fields: [ordersProducts.productId],
        references: [products.id],
    }),
}));
