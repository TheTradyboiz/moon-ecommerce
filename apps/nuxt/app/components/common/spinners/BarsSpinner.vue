<script setup lang="ts">
    import { cn } from "@/lib/utils";
    import { cva, type VariantProps } from "class-variance-authority";
    import type { ClassValue } from "class-variance-authority/types";

    type Variants = VariantProps<typeof variants>;

    interface Props {
        size?: Variants["size"];
    }

    const variants = cva("animate-pulse", {
        variants: {
            variant: {
                default: "bg-primary",
            },
            size: {
                default: "w-1 h-6",
                sm: "w-1 h-3",
                lg: "w-2 h-12",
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
    });

    const classes = computed(() =>
        cn(variants({ size: props.size }), attrs.class as ClassValue),
    );
</script>

<template>
    <div class="flex space-x-1">
        <div
            :class="[classes, '[animation-delay:0s] [animation-duration:1.2s]']"
        />
        <div
            :class="[
                classes,
                '[animation-delay:0.2s] [animation-duration:1.2s]',
            ]"
        />
        <div
            :class="[
                classes,
                '[animation-delay:0.4s] [animation-duration:1.2s]',
            ]"
        />
        <div
            :class="[
                classes,
                '[animation-delay:0.6s] [animation-duration:1.2s]',
            ]"
        />
    </div>
</template>
