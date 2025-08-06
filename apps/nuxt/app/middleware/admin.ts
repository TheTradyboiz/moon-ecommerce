import { authClient } from "@/lib/auth-client";

export default defineNuxtRouteMiddleware(async () => {
    const { $localeRoute } = useNuxtApp();
    const { data: session } = await authClient.useSession(useFetch);

    if (
        session.value &&
        session.value.user &&
        session.value.user.role !== "admin"
    ) {
        return navigateTo(
            $localeRoute({
                path: "/",
                query: {
                    error: "unauthorized" satisfies ServerResponse.ErrorType,
                },
            }),
        );
    }
});
