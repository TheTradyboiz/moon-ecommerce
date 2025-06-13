declare global {
    namespace Modal {
        type ComponentLoader = () => Promise<{ default: Component }>;

        interface Args {
            loader: ComponentLoader;
        }
    }
}

export {};
