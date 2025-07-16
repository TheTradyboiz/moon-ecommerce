import type { InferEnum, InferSelectModel } from "drizzle-orm";
import type { userRole } from "@@/server/database/index";
import "nuxt-auth-utils";

type UserRole = InferEnum<typeof userRole>;

declare module "nuxt-auth-utils" {
    interface User {
        id: InferSelectModel<typeof tables.users>["id"];
        email: string;
        role: UserRole;
        name: string;
    }

    interface UserSession {
        user: User;
        loggedInAt: number;
    }
}

export {};
