interface TabMeta {
    label: string;
    value: string;
    actomic?: boolean;
}

interface Tab {
    meta: TabMeta;
    __component: Modal.ComponentLoader;
}

interface TabDefinition {
    meta: TabMeta;
    component: string;
}

const modules = import.meta.glob("~/components/**/*.vue");
const componentRegistry: Record<string, () => Promise<unknown>> =
    Object.fromEntries(
        Object.entries(modules).map(([path, loader]) => {
            const name = path.split("/").pop()?.replace(".vue", "") || "";
            return [name, loader];
        }),
    );

export default function (initialTabs: TabDefinition[]) {
    const tabs = useState<TabDefinition[]>("tab:definitions", () =>
        initialTabs.filter((tab) => componentRegistry[tab.component]),
    );
    const activeTab = useState(() => tabs.value.at(0));

    const component = computed(() => {
        if (!activeTab.value) return;

        const component = defineAsyncComponent({
            loader: componentRegistry[
                activeTab.value.component
            ] as Modal.ComponentLoader,
        });

        if (!component) return;

        return markRaw(component);
    });

    function addTab(...items: TabDefinition[]) {
        const existingValues = new Set(tabs.value.map((tab) => tab.meta.value));
        const newItems = items.filter(
            (item) =>
                !existingValues.has(item.meta.value) &&
                componentRegistry[item.component],
        );

        if (newItems.length > 0) {
            tabs.value = [...tabs.value, ...newItems];
        }
    }

    function removeTab(value: Tab["meta"]["value"]) {
        if (activeTab.value?.meta.value === value) return;
        tabs.value = tabs.value.filter((tab) => tab.meta.value !== value);
    }

    function setActiveTab(value: Tab["meta"]["value"]) {
        const previousTab = activeTab.value;
        const newTab = tabs.value.find((tab) => tab.meta.value === value);

        if (!newTab) return;

        activeTab.value = newTab;

        if (previousTab?.meta.actomic)
            nextTick(() => removeTab(previousTab.meta.value));
    }

    return {
        tabs: readonly(tabs),
        activeTab: readonly(activeTab),
        component,
        addTab,
        removeTab,
        setActiveTab,
    };
}
