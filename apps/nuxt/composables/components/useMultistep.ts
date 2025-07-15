import type z from "zod";

interface FormStep<C extends Component> {
    validationSchema?: ComputedRef<z.ZodDefault<z.ZodTypeAny>>;
    component: C;
    props?: Modal.ComponentProps<C>;
    key: string;
}

interface InitialStep<C extends Component> extends Modal.Args<C> {
    validationSchema?: ComputedRef<z.ZodDefault<z.ZodTypeAny>>;
}

type StepState = "valid" | "error" | "iddle";

export default function <T extends object, C extends Component = Component>(
    stateKey: string,
    initialSteps: InitialStep<C>[],
) {
    const data = useState<T>(stateKey, () => ({} as T));

    const steps = useState<FormStep<C>[]>("use-multistep-form:steps", () => []);
    const currentIndex = useState<number>(
        "use-multistep-form:current-index",
        () => 0,
    );

    const state = useState<StepState>(
        "use-multistep-form:state",
        () => "iddle",
    );

    const current = computed(() => steps.value[currentIndex.value] ?? null);

    if (getCurrentInstance())
        onMounted(() => {
            watch(
                () => initialSteps.length,
                () => {
                    steps.value = initialSteps.map((step) => {
                        const component = defineAsyncComponent({
                            loader: step.loader,
                        });

                        return {
                            component: markRaw(component),
                            ...step,
                        };
                    });
                },
                { immediate: true },
            );
        });

    const hasPrev = computed(() => currentIndex.value > 0);
    const hasNext = computed(
        () =>
            currentIndex.value < steps.value.length - 1 &&
            state.value === "valid",
    );

    function prev() {
        if (hasPrev.value) currentIndex.value--;
    }

    function next() {
        if (hasNext.value) {
            currentIndex.value++;
            state.value = "iddle";
        }
    }

    return {
        data,
        state,
        steps,
        current,
        currentIndex,
        hasPrev,
        hasNext,
        prev,
        next,
    };
}
