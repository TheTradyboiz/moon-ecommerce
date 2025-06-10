import type { Component } from "vue";

export default function () {
    const open = useState(() => false);
    const component = shallowRef();

    function setCurrentComponent(
        __component: () => Promise<{ default: Component }>,
    ) {
        component.value = defineAsyncComponent(__component);
    }

    return {
        open,
        setCurrentComponent,
        component,
    };
}
