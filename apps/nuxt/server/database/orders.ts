import { relations } from "drizzle-orm";
import {
    pgTable,
    pgEnum,
    integer,
    serial,
    text,
    timestamp,
    varchar,
    decimal,
    primaryKey,
} from "drizzle-orm/pg-core";
import { users, products } from "./index";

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

    notes: text("notes"),
    annotations: text("annotations"),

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
}));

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
    },
    (table) => [primaryKey({ columns: [table.orderId, table.productId] })],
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
