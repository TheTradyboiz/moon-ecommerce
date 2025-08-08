import { relations } from "drizzle-orm";
import { pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { collectionsBanners, productImages } from "./index";

export const images = pgTable("images", {
    id: serial("id").primaryKey(),
    path: text("path").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const imagesRelations = relations(images, ({ many }) => ({
    products: many(productImages),
    collectionsBanner: many(collectionsBanners),
}));
