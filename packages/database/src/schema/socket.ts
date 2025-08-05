import { relations } from "drizzle-orm";
import {
    integer,
    pgTable,
    varchar,
    timestamp,
    primaryKey,
    index,
} from "drizzle-orm/pg-core";
import { users } from "./index";

export const socketUsers = pgTable(
    "socket_users",
    {
        socketId: varchar("socket_id", { length: 255 }).notNull(),
        userId: integer("user_id")
            .notNull()
            .references(() => users.id, {
                onDelete: "cascade",
                onUpdate: "cascade",
            }),
        connectedAt: timestamp("connected_at", { withTimezone: true })
            .notNull()
            .defaultNow(),
        lastActive: timestamp("last_active", { withTimezone: true })
            .notNull()
            .defaultNow(),
    },
    (table) => [
        primaryKey({ columns: [table.socketId, table.userId] }),
        index("socket_users_user_id_idx").on(table.userId),
        index("socket_users_socket_id_idx").on(table.socketId),
        index("socket_users_user_connected_idx").on(
            table.userId,
            table.socketId,
        ),
    ],
);

export const socketUsersRelations = relations(socketUsers, ({ one }) => ({
    user: one(users, {
        fields: [socketUsers.userId],
        references: [users.id],
    }),
}));
