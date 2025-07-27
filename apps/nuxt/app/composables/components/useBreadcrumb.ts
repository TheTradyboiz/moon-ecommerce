import type { WatchStopHandle } from "vue";

export default function () {
    const generatedBreadcrumbs = useState<
        Components.Breadcrumb.GeneratedItem[]
    >("use-breadcrumb:generated-breadcrumbs", () => []);

    const routeBreadcrumbs = useState<
        (Components.Breadcrumb.PageMeta & { href: string })[]
    >("use-breadcrumb:route-breadcrumbs", () => []);

    const watcher = useState<WatchStopHandle>("use-breadcrumb:watcher");

    const router = useRouter();
    const route = useRoute();

    function generateBreadcrumbs(
        items: (Components.Breadcrumb.PageMeta & { href: string })[],
    ) {
        const generatedItems = items.map((element, index, array) => {
            const nextItem = array[index + 1];

            if (!nextItem) return { ...element };

            return {
                label: element.label,
                href: element.href,
                type: nextItem.parent?.type || element.type,
            };
        }) as Components.Breadcrumb.GeneratedItem[];

        if (generatedItems.length > CONSTANTS.COMPONENTS.BREADCRUMB.MAX_ITEMS) {
            const firstElement = generatedItems[0]!;

            generatedBreadcrumbs.value = [
                firstElement,
                { type: "ellipsis" },
                ...generatedItems.slice(
                    -CONSTANTS.COMPONENTS.BREADCRUMB.MAX_ITEMS + 1,
                ),
            ];
            return;
        }

        generatedBreadcrumbs.value = generatedItems;
    }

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
            .filter((item): item is NonNullable<typeof item> => item !== null);

        routeBreadcrumbs.value = items;
        generateBreadcrumbs(items);
    }

    function push(
        ...items: (Components.Breadcrumb.PageMeta & { href: string })[]
    ) {
        generateBreadcrumbs([...routeBreadcrumbs.value, ...items]);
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
        breadcrumbs: readonly(generatedBreadcrumbs),
        push,
    };
}
