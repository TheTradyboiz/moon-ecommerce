import type { InferSelectModel } from "drizzle-orm";
import "nuxt-auth-utils";

declare module "nuxt-auth-utils" {
    interface User {
        id: InferSelectModel<typeof tables.users>["id"];
        email: string;
        role: Models.User.Roles;
        name: string;
    }

    interface UserSession {
        user: User;
        loggedInAt: number;
    }
}

export { };
