export default function () {
    const router = useRouter();
    const route = useRoute();

    const allBreadcrumbs = useState<Components.Breadcrumb.GeneratedItem[]>(
        "use-breadcrumb:breadcrumbs",
        () => [],
    );

    const breadcrumbs = computed<Components.Breadcrumb.GeneratedItem[]>(() => {
        if (
            allBreadcrumbs.value.length
            > CONSTANTS.COMPONENTS.BREADCRUMB.MAX_ITEMS
        ) {
            const firstElement = allBreadcrumbs.value[0]!;

            return [
                firstElement,
                { type: "ellipsis", key: Math.random().toString(36).slice(2) },
                ...allBreadcrumbs.value.slice(
                    -CONSTANTS.COMPONENTS.BREADCRUMB.MAX_ITEMS + 1,
                ),
            ];
        }

        return allBreadcrumbs.value;
    });

    function generateBreadcrumbs(
        items: Components.Breadcrumb.ExtractedFromRoute[],
    ) {
        const generatedItems = items.map((element, index, array) => {
            const nextItem = array[index + 1];

            if (!nextItem)
                return { ...element };

            return {
                label: element.label,
                href: element.href,
                key: element.key,
                type: nextItem.parent?.type || element.type,
            };
        });

        return generatedItems;
    }

    function generateStaticRouteBreadcrumbs() {
        const routes = router.getRoutes();
        const segments = route.path.split("/").filter(Boolean);
        const paths = segments.map((_, index) => {
            const pathSegments = segments.slice(0, index + 1);
            return `/${pathSegments.join("/")}`;
        });

        const items: Components.Breadcrumb.ExtractedFromRoute[] = paths
            .map((path) => {
                const matchedRoute
                    = routes.find(r => r.path === path)
                    || routes.find((r) => {
                        const pattern = r.path
                            .replace(/:\w+\(\)/g, "[^/]+")
                            .replace(/:\w+/g, "[^/]+")
                            .replace(/\*/g, ".*");

                        const regex = new RegExp(`^${pattern}$`);
                        return regex.test(path);
                    });

                if (!matchedRoute)
                    return null;
                if (!matchedRoute.meta.breadcrumb)
                    return null;
                if (matchedRoute.meta.breadcrumb.visible === false)
                    return null;

                const breadcrumb = matchedRoute.meta.breadcrumb;
                const label
                    = typeof breadcrumb.label === "function"
                        ? breadcrumb.label()
                        : breadcrumb.label;

                return {
                    label,
                    href: path,
                    type: breadcrumb.type,
                    parent: breadcrumb.parent,
                    key: Math.random().toString(36).slice(2),
                } satisfies Components.Breadcrumb.ExtractedFromRoute;
            })
            .filter((item): item is NonNullable<typeof item> => item !== null);

        return items;
    }

    function init(
        dynamicBreadcrumbs: Components.Breadcrumb.ExtractedFromRoute[] = [],
    ) {
        const routeBreadcrumbs = generateStaticRouteBreadcrumbs();
        const generatedBreadcrumbs = generateBreadcrumbs([
            ...routeBreadcrumbs,
            ...dynamicBreadcrumbs,
        ]);
        allBreadcrumbs.value = generatedBreadcrumbs;
    }

    function afterInit(cb: () => Components.Breadcrumb.ExtractedFromRoute[]) {
        nextTick(() => {
            init(cb());
        });
    }

    onMounted(() => {
        watch(
            () => route.path,
            () => {
                init();
            },
            { immediate: true, flush: "pre" },
        );
    });

    return {
        allBreadcrumbs: readonly(allBreadcrumbs),
        breadcrumbs,
        afterInit,
    };
}
