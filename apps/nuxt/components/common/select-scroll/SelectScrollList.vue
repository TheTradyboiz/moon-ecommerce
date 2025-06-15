<script setup lang="ts" generic="T extends Record<string, any>">
    interface Props {
        data: T[];
        index: keyof T;
        multiple?: boolean;
        meta?: {
            title: string;
            description?: string;
        };
        component?: {
            itemHeight?: number;
        };
    }

    const props = withDefaults(defineProps<Props>(), {
        meta: () => ({ title: "", description: "" }),
        component: () => ({ itemHeight: 32 }),
        multiple: false,
    });

    defineEmits<{
        submit: [selectedItems: Set<T[typeof props.index]>];
    }>();

    const selectedItems = ref(new Set<T[typeof props.index]>());

    const reactiveData = toRef(props, "data");

    const { list, containerProps, wrapperProps } = useVirtualList(
        reactiveData,
        {
            itemHeight: props.component.itemHeight as number,
        },
    );
</script>

<template>
    <SheetContent>
        <SheetHeader>
            <SheetTitle>
                <template v-if="meta.title">
                    {{ $t(meta.title) }}
                </template>
            </SheetTitle>
            <SheetDescription>
                <template v-if="meta.description">
                    {{ $t(meta.description) }}
                </template>
            </SheetDescription>
        </SheetHeader>

        <div v-bind="containerProps" class="px-4 h-full">
            <div v-bind="wrapperProps" class="space-y-2">
                <div
                    v-for="{ data: item, index: _index } in list"
                    :key="_index"
                >
                    <Toggle
                        as-child
                        class="w-full"
                        :default-value="selectedItems.has(item[index])"
                        @update:model-value="
                            (payload) => {
                                if (!payload) return;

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
                                $index: index,
                            }"
                        />
                    </Toggle>
                </div>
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
