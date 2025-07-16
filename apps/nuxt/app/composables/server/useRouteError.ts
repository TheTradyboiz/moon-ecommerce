import type { WatchStopHandle } from "vue";

export default function () {
    const watchers = useState<Set<WatchStopHandle>>(
        "use-route-error:watchers",
        () => new Set<WatchStopHandle>(),
    );

    const { $localeRoute } = useNuxtApp();
    const route = useRoute();

    function on<T extends ServerResponse.MiddlewareRouteError>(
        error: T,
        cb: () => unknown,
        path?: string,
    ) {
        const stopWatcher = watch(
            () => route.query.error,
            (generatedError) => {
                if ((generatedError as T) !== error) return;

                cb();

                const query = new Map(Object.entries(route.query));
                query.delete("error");

                const targetPath = path ?? route.path;

                navigateTo(
                    $localeRoute({
                        path: targetPath,
                        query: Object.fromEntries(query),
                    }),
                );
            },
            { immediate: true },
        );

        watchers.value.add(stopWatcher);
    }

    onUnmounted(() => {
        watchers.value.forEach((watcher) => watcher());
        watchers.value.clear();
    });

    return {
        on,
    };
}
