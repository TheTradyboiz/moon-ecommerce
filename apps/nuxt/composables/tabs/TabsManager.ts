const modules = import.meta.glob("~/components/**/*.vue");
const componentRegistry = Object.fromEntries(
    Object.entries(modules).map(([path, loader]) => {
        const name = path.split("/").pop()?.replace(".vue", "") || "";
        return [name, loader];
    }),
) as Record<string, () => Promise<{ default: Component }>>;

export class TabsManager {
    #tabs: Ref<Components.TabManager.TabDefinition[]>;
    #activeTab: Ref<Components.TabManager.TabDefinition>;

    constructor(
        initialTabs: Components.TabManager.TabDefinition[],
        stateKey: string,
    ) {
        this.#tabs = useState(`tabs:${stateKey}`, () =>
            initialTabs.filter((tab) => componentRegistry[tab.component]),
        );

        if (!this.#tabs.value.length)
            throw createError({
                statusCode: 400,
                statusMessage: "at least one tab should be provided",
            });

        this.#activeTab = useState<Components.TabManager.TabDefinition>(
            `active:${stateKey}`,
            () => this.tabs.value[0],
        );
    }

    get tabs() {
        return readonly(this.#tabs);
    }

    get activeTab() {
        return readonly(this.#activeTab);
    }

    get component() {
        return computed(() => {
            if (!this.#activeTab.value) return;

            const component = defineAsyncComponent({
                loader: componentRegistry[this.#activeTab.value.component],
            });

            if (!component) return;

            return markRaw(component);
        });
    }

    addTab(...items: Components.TabManager.TabDefinition[]) {
        const existingValues = new Set(
            this.#tabs.value.map((tab) => tab.meta.value),
        );
        const newItems = items.filter(
            (item) =>
                !existingValues.has(item.meta.value) &&
                componentRegistry[item.component],
        );

        if (newItems.length > 0) {
            this.#tabs.value = [...this.#tabs.value, ...newItems];
        }
    }

    removeTab(value: Components.TabManager.TabMeta["value"]) {
        if (this.#activeTab.value?.meta.value === value) return;

        this.#tabs.value = this.#tabs.value.filter(
            (tab) => tab.meta.value !== value,
        );
    }

    setActiveTab(value: Components.TabManager.TabMeta["value"]) {
        const previousTab = this.#activeTab.value;
        const newTab = this.#tabs.value.find((tab) => tab.meta.value === value);

        if (!newTab) return;

        this.#activeTab.value = newTab;

        if (previousTab?.meta.actomic)
            nextTick(() => this.removeTab(previousTab.meta.value));
    }
}
