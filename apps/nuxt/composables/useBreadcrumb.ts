// composables/useBreadcrumb.ts
import type { WatchStopHandle } from "vue";

const MAX_ITEMS = 3;

export default function () {
    const breadcrumbs = useState<Components.Breadcrumb.GeneratedItem[]>(
        () => [],
    );
    const watcher = useState<WatchStopHandle>();

    const router = useRouter();
    const route = useRoute();

    function updateBreadcrumbs() {
        const routes = router.getRoutes();
        const segments = route.path.split("/").filter(Boolean);
        const paths = segments.map((_, index) => {
            const pathSegments = segments.slice(0, index + 1);
            return "/" + pathSegments.join("/");
        });

        const items = paths
            .map((path) => {
                const matchedRoute =
                    routes.find((r) => r.path === path) ||
                    routes.find((r) => {
                        const pattern = r.path
                            .replace(/:\w+\(\)/g, "[^/]+")
                            .replace(/:\w+/g, "[^/]+")
                            .replace(/\*/g, ".*");

                        const regex = new RegExp(`^${pattern}$`);
                        return regex.test(path);
                    });

                if (!matchedRoute) return null;
                if (!matchedRoute.meta.breadcrumb) return null;
                if (matchedRoute.meta.breadcrumb.visible === false) return null;

                const breadcrumb = matchedRoute.meta.breadcrumb;
                const label =
                    typeof breadcrumb.label === "function"
                        ? breadcrumb.label()
                        : breadcrumb.label;

                return {
                    label,
                    href: path,
                    type: breadcrumb.type,
                    parent: breadcrumb.parent,
                };
            })
            .filter((item): item is NonNullable<typeof item> => item !== null)
            .map((element, index, array) => {
                const nextItem = array[index + 1];

                if (!nextItem) return { ...element };

                return {
                    label: element.label,
                    href: element.href,
                    type: nextItem.parent?.type || element.type,
                };
            }) satisfies Components.Breadcrumb.GeneratedItem[];

        if (items.length > MAX_ITEMS) {
            breadcrumbs.value = [
                items[0],
                { type: "ellipsis" },
                ...items.slice(-MAX_ITEMS + 1),
            ];
            return;
        }

        breadcrumbs.value = items;
    }

    onMounted(() => {
        const stopWatcher = watch(() => route.path, updateBreadcrumbs, {
            immediate: true,
        });

        watcher.value = stopWatcher;
    });

    onUnmounted(() => {
        if (watcher.value) {
            watcher.value();
        }
    });

    return {
        breadcrumbs,
    };
}
