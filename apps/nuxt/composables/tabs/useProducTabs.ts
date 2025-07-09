export default function () {
    const manager = new TabsManager(
        [
            {
                meta: {
                    label: "Description",
                    value: "description",
                    actomic: false,
                },
                component: "ModelsProductsDescription",
            },
        ],
        "product:tabs",
    );

    return manager;
}
