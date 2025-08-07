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

    const props = withDefaults(defineProps<Props>(), {
        size: "default",
        variant: "default",
    });

    const variants = cva("border-2 border-blue-200 rounded-full animate-spin", {
        variants: {
            variant: {
                default:
                    "border-t-primary dark:border-t-purple-600 border-blue-100",
            },
            size: {
                default: "size-6",
                sm: "size-3",
                lg: "size-12",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    });

    const attrs = useAttrs();
    const classes = computed(() =>
        cn(variants({ size: props.size }), attrs.class as ClassValue),
    );
</script>

<template>
    <div :class="classes" />
</template>
