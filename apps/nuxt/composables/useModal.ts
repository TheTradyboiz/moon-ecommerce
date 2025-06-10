import type { Component } from "vue";

interface SheetModalOptions {
    type: "sheet";
    side: "left" | "right" | "top" | "bottom";
}

interface DialogModalOptions {
    type: "dialog";
}

type ModalOptions = SheetModalOptions | DialogModalOptions;

export default function () {
    const open = useState(() => false);
    const modalComponent = shallowRef<Component | null>(null);
    const modalOptions = useState<ModalOptions>("modal-options", () => ({
        type: "sheet",
        side: "right",
    }));

    function setCurrentComponent(
        __component: () => Promise<{ default: Component }>,
        options: ModalOptions = { type: "sheet", side: "right" },
    ) {
        modalComponent.value = defineAsyncComponent(__component);

        if (options) {
            modalOptions.value = options;
        }
    }

    return {
        open,
        setCurrentComponent,
        modalComponent,
        modalOptions,
    };
}
