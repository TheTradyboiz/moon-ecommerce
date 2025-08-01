type ExtractRefType<T> = T extends MaybeRefOrGetter<infer U> ? U : T;

type ReactiveProps<T> = {
    [K in keyof T]: ComputedRef<ExtractRefType<T[K]>>;
};

export default function <T extends Record<string, unknown>>(
    props: T,
): ReactiveProps<T> {
    const reactiveProps = {} as ReactiveProps<T>;

    for (const key in props) {
        if (Object.prototype.hasOwnProperty.call(props, key)) {
            reactiveProps[key] = computed(() =>
                toValue(props[key]),
            ) as ReactiveProps<T>[typeof key];
        }
    }

    return reactiveProps;
}
