<script setup lang="ts">
    import { cn } from "@/lib/utils";
    import { cva, type VariantProps } from "class-variance-authority";
    import type { ClassValue } from "class-variance-authority/types";

    type Variants = VariantProps<typeof variants>;

    interface Props {
        size?: Variants["size"];
        variant?: Variants["variant"];
    }

    const variants = cva("rounded-full animate-bounce", {
        variants: {
            variant: {
                default: "bg-primary",
            },
            size: {
                default: "size-3",
                sm: "size-2",
                lg: "size-6",
            },
        },
        defaultVariants: {
            size: "default",
            variant: "default",
        },
    });

    defineOptions({
        inheritAttrs: false,
    });

    const attrs = useAttrs();
    const props = withDefaults(defineProps<Props>(), {
        size: "default",
        variant: "default",
    });

    const classes = computed(() =>
        cn(variants({ size: props.size }), attrs.class as ClassValue),
    );
</script>

<template>
    <div
        :class="
            cn('flex', {
                'space-x-1': size !== 'sm',
            })
        "
    >
        <div :class="[classes, '[animation-delay:-0.3s]']" />
        <div :class="[classes, '[animation-delay:-0.15s]']" />
        <div :class="classes" />
    </div>
</template>
