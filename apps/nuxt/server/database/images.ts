import { relations } from "drizzle-orm";
import { pgTable, serial, timestamp } from "drizzle-orm/pg-core";
import { bytea, productImages, collectionsBanners } from "./index";

export const images = pgTable("images", {
    id: serial("id").primaryKey(),
    image: bytea("image").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const imagesRelations = relations(images, ({ many }) => ({
    products: many(productImages),
    collectionsBanner: many(collectionsBanners),
}));
