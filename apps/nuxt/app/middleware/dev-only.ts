import process from "node:process";

export default defineNuxtRouteMiddleware(() => {
    const { $localeRoute } = useNuxtApp();
    const nodeEnv = process.env.NODE_ENV;

    if (nodeEnv !== "development")
        return navigateTo($localeRoute({ path: "/" }));
});
