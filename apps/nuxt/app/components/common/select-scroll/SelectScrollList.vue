<script
    setup
    lang="ts"
    generic="T extends Record<string, any>, K extends keyof T"
>
    interface Props {
        data: MaybeRefOrGetter<T[]>;
        index: K;
        initialSelected?: MaybeRefOrGetter<Array<T[K]>>;
        multiple?: boolean;
        loading?: MaybeRefOrGetter<boolean>;
        hasMore?: MaybeRefOrGetter<boolean>;
        component?: {
            itemHeight?: number;
        };
    }

    const props = withDefaults(defineProps<Props>(), {
        component: () => ({ itemHeight: 32 }),
        initialSelected: () => [],
        multiple: false,
        loading: false,
        hasMore: false,
    });

    const emit = defineEmits<{
        submit: [selectedItems: Set<T[typeof props.index]>];
        loadMode: [];
    }>();

    const { data, hasMore, loading, initialSelected } = useReactiveProps(props);

    const sentinel = useTemplateRef("sentinel");
    const selectedItems = ref(new Set<T[typeof props.index]>());
    const { list, containerProps, wrapperProps } = useVirtualList(data, {
        itemHeight: props.component.itemHeight as number,
    });
    const { stop } = useIntersectionObserver(
        sentinel,
        ([entry]) => {
            if (entry?.isIntersecting && hasMore.value && !props.loading)
                emit("loadMode");
        },
        { threshold: 0.1, rootMargin: "100px" },
    );

    function toggleSelect(item: T) {
        const itemKey = item[props.index];
        const isSelected = selectedItems.value.has(itemKey);

        if (isSelected) {
            selectedItems.value.delete(itemKey);
            return;
        }

        if (!props.multiple && selectedItems.value.size > 1 && !isSelected) {
            toast.warning($t("components.select_scroll.errors.one_element"), {
                position: "top-left",
            });

            return;
        }

        selectedItems.value.add(itemKey);
    }

    onMounted(() => {
        watchEffect(() => {
            selectedItems.value = new Set<T[typeof props.index]>(
                initialSelected.value,
            );
        });
    });

    onBeforeUnmount(() => {
        stop();
    });
</script>

<template>
    <Sheet>
        <SheetTrigger as-child>
            <slot name="trigger" />
        </SheetTrigger>
        <SheetContent>
            <SheetHeader>
                <slot name="header" />
            </SheetHeader>

            <div v-bind="containerProps" class="px-4 h-full">
                <div v-bind="wrapperProps" class="space-y-2">
                    <div
                        v-for="{ data: item, index: _index } in list"
                        :key="_index"
                    >
                        <Toggle
                            as-child
                            :default-value="selectedItems.has(item[index])"
                            class="p-0"
                            @update:model-value="
                                (payload) => {
                                    if (!payload) {
                                        selectedItems.delete(item[index]);
                                        return;
                                    }

                                    if (!multiple && selectedItems.size === 1) {
                                        toast.warning(
                                            $t(
                                                'components.select_scroll.errors.one_element',
                                            ),
                                            { position: 'top-left' },
                                        );

                                        return;
                                    }

                                    selectedItems.add(item[index]);
                                }
                            "
                        >
                            <slot
                                v-bind="{
                                    ...item,
                                    $item: item,
                                    $index: _index,
                                    $selected: selectedItems.has(item[index]),
                                    $toggleSelect: () => toggleSelect(item),
                                }"
                            />
                        </Toggle>
                    </div>

                    <div v-if="loading" class="flex justify-center py-4">
                        <slot name="loading">
                            <BarsSpinner />
                        </slot>
                    </div>

                    <div
                        v-show="hasMore && !loading"
                        ref="sentinel"
                        class="h-px bg-transparent"
                        aria-hidden="true"
                    />
                </div>
            </div>

            <SheetFooter>
                <SheetClose as-child>
                    <Button
                        :disabled="!selectedItems.size"
                        @click="
                            () => {
                                $emit('submit', selectedItems);
                            }
                        "
                    >
                        <slot name="submit" />
                    </Button>
                </SheetClose>
            </SheetFooter>
        </SheetContent>
    </Sheet>
</template>

<style scoped>
    ::-webkit-scrollbar {
        width: 0.5rem;
    }

    ::-webkit-scrollbar-track {
        background: transparent;
    }

    ::-webkit-scrollbar-thumb {
        background: #969191;
        border-radius: 0.2rem;
    }
</style>
