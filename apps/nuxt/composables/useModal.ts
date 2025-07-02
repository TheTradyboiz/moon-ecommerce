import type { ShallowRef } from "vue";

const MODAL_STORAGE_LENGTH = 3;

export default function () {
    const modalComponents = useState<ShallowRef<Component | null>[]>(
        "modal:components",
        () => Array(MODAL_STORAGE_LENGTH).fill(null),
    );
    const currentComponentIndex = useState("modal:currentIndex", () => 0);
    const currentComponent = computed<ShallowRef<Component | null> | null>(
        () => {
            if (!modalComponents.value) return null;

            const index = currentComponentIndex.value;
            if (index < 0 || index > modalComponents.value.length) return null;

            return modalComponents.value[index];
        },
    );

    const open = useState("modal:open", () => false);
    const componentProps = useState<unknown>();

    function nextIndex() {
        if (!modalComponents.value) return;

        currentComponentIndex.value =
            (currentComponentIndex.value + 1) % MODAL_STORAGE_LENGTH;
    }

    function loadComponent<C extends Component>({ loader, props }: Modal.Args<C>) {
        const component = defineAsyncComponent({
            loader,
            delay: 0,
            timeout: 5000,
        });

        nextIndex();

        nextTick(() => {
            modalComponents.value[currentComponentIndex.value] =
                shallowRef<Component>(markRaw(component));

            componentProps.value = props;
        });
    }

    return {
        modalComponents,
        componentProps,
        currentComponent,
        currentComponentIndex,
        loadComponent,
        open,
    };
}
