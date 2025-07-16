import type { User } from "nuxt-auth-utils";

export default defineNuxtRouteMiddleware(() => {
    const { loggedIn, user } = useUserSession();
    const { $localeRoute } = useNuxtApp();

    if (
        !loggedIn.value ||
        !user.value ||
        (user.value as User | null)?.role !== "admin"
    ) {
        return navigateTo(
            $localeRoute({
                path: "/",
                query: {
                    error: "not_enough_permissions" satisfies ServerResponse.MiddlewareRouteError,
                },
            }),
        );
    }
});
