import {
    boolean,
    jsonb,
    pgEnum,
    pgTable,
    serial,
    timestamp,
    varchar,
} from "drizzle-orm/pg-core";

export const cronTaskType = pgEnum("cron_tasks_type", ["socket-id-cleanup"]);

export const cronTasks = pgTable("cron_tasks", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 255 }).notNull().unique(),
    type: cronTaskType("type").notNull(),
    schedule: varchar("schedule", { length: 100 }).notNull(),
    args: jsonb("args").$type<Record<string, unknown>>(),
    enabled: boolean("enabled").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
        .notNull()
        .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
        .notNull()
        .defaultNow()
        .$onUpdateFn(() => new Date()),
});
