import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { customSession } from "better-auth/plugins";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "@moon-ecommerce/packages-database";

const db = drizzle(process.env.DATABASE_URL!, { schema });

export const auth = betterAuth({
    database: drizzleAdapter(db, { provider: "pg", usePlural: true }),
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        minPasswordLength: CONSTANTS.VALIDATION.MIN_PASSWORD_LENGTH,
    },
    plugins: [
        customSession(async ({ user, session }) => {
            const [userInformation] = await db
                .select()
                .from(tables.usersInformation)
                .where(eq(tables.usersInformation.userId, user.id))
                .limit(1);

            return {
                user: {
                    ...user,
                    role: userInformation.role,
                },
                session,
            };
        }),
    ],
});
