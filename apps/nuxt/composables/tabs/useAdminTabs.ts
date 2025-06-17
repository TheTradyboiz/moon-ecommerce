export default function () {
    const manager = new TabsManager(
        [
            {
                meta: {
                    label: "Home",
                    value: "pages.home.title",
                    actomic: false,
                },
                component: "Input",
            },
        ],
        "admin:tabs",
    );
    
    return manager;
}
