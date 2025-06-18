export default function () {
    const manager = new TabsManager(
        [
            {
                meta: {
                    label: "models.images.create.label",
                    value: "images:create",
                    actomic: false,
                },
                component: "ImagesManage",
            },
        ],
        "admin:tabs",
    );

    return manager;
}
