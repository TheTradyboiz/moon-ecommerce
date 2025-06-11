import type { InferEnum } from "drizzle-orm";
import type { userRole } from "~/server/database/index";

type UserRole = InferEnum<typeof userRole>;

declare module "#auth-utils" {
    interface User {
        id: string;
        email: string;
        role: UserRole;
    }

    interface UserSession {
        loggedInAt: number;
    }
}

export {};
