<script setup lang="ts">
    import type { VariantProps } from "class-variance-authority";
    import type { ClassValue } from "class-variance-authority/types";
    import { cva } from "class-variance-authority";
    import { cn } from "@/lib/utils";

    type Variants = VariantProps<typeof variants>;

    interface Props {
        size?: Variants["size"];
        variant?: Variants["variant"];
    }

    defineOptions({
        inheritAttrs: false,
    });

    const props = withDefaults(defineProps<Props>(), {
        size: "default",
        variant: "default",
    });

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

    const attrs = useAttrs();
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
        <div class="[animation-delay:-0.3s]" :class="[classes]" />
        <div class="[animation-delay:-0.15s]" :class="[classes]" />
        <div :class="classes" />
    </div>
</template>
