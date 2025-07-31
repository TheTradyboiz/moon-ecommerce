type ReactiveProps<T> = {
    [K in keyof T]: T[K] extends MaybeRefOrGetter<infer U>
        ? ComputedRef<U>
        : ComputedRef<T[K]>;
};

export default function <T extends Record<string, unknown>>(
    props: T,
): ReactiveProps<T> {
    const reactiveProps = {} as ReactiveProps<T>;

    for (const key in props) {
        if (props.hasOwnProperty(key)) {
            reactiveProps[key] = computed(() =>
                toValue(props[key]),
            ) as ReactiveProps<T>[typeof key];
        }
    }

    return reactiveProps;
}
