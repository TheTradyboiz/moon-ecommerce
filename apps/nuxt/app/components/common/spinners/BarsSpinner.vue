<script setup lang="ts">
    import type { VariantProps } from "class-variance-authority";
    import type { ClassValue } from "class-variance-authority/types";
    import { cva } from "class-variance-authority";
    import { cn } from "@/lib/utils";

    type Variants = VariantProps<typeof variants>;

    interface Props {
        size?: Variants["size"];
    }

    defineOptions({
        inheritAttrs: false,
    });

    const props = withDefaults(defineProps<Props>(), {
        size: "default",
    });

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

    const attrs = useAttrs();
    const classes = computed(() =>
        cn(variants({ size: props.size }), attrs.class as ClassValue),
    );
</script>

<template>
    <div class="flex space-x-1">
        <div
            class="[animation-delay:0s] [animation-duration:1.2s]"
            :class="[classes]"
        />
        <div
            class="[animation-delay:0.2s] [animation-duration:1.2s]"
            :class="[classes]"
        />
        <div
            class="[animation-delay:0.4s] [animation-duration:1.2s]"
            :class="[classes]"
        />
        <div
            class="[animation-delay:0.6s] [animation-duration:1.2s]"
            :class="[classes]"
        />
    </div>
</template>
