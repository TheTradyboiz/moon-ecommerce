import { createAuthClient } from "better-auth/vue";
import { customSessionClient } from "better-auth/client/plugins";
import type { auth } from "@@/server/utils/auth";

export const authClient = createAuthClient({
    plugins: [customSessionClient<typeof auth>()],
});
