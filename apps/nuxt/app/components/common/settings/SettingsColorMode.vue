<script setup lang="ts">
    import { Laptop, Sun, Moon } from "lucide-vue-next";
    import type { TooltipContentProps } from "reka-ui";

    interface Props {
        contentProps?: TooltipContentProps;
    }

    defineProps<Props>();

    const colorMode = useColorMode();

    const modes: Components.ColorModeOption[] = [
        {
            value: "light",
            icon: Sun,
            label: "components.settings.color_mode.light",
        },
        {
            value: "dark",
            icon: Moon,
            label: "components.settings.color_mode.dark",
        },
        {
            value: "system",
            icon: Laptop,
            label: "components.settings.color_mode.system",
        },
    ];

    const currentMode = computed(
        () =>
            modes.find((mode) => mode.value === colorMode.preference) ||
            modes[0]!,
    );

    function getNextMode(
        current: Components.ColorModeOption["value"],
    ): Components.ColorModeOption["value"] {
        const currentIndex = modes.findIndex((mode) => mode.value === current);
        const nextIndex = (currentIndex + 1) % modes.length;
        return modes[nextIndex]?.value ?? modes[0]!.value;
    }

    function updateColorMode() {
        colorMode.preference = getNextMode(
            colorMode.preference as Components.ColorModeOption["value"],
        );
    }
</script>

<template>
    <ClientOnly>
        <TooltipProvider>
            <Tooltip>
                <TooltipTrigger as-child>
                    <Button
                        variant="outline"
                        size="icon"
                        @click="updateColorMode"
                    >
                        <component :is="currentMode.icon" class="size-4" />
                        <span class="sr-only">{{ $t(currentMode.label) }}</span>
                    </Button>
                </TooltipTrigger>
                <TooltipContent v-bind="contentProps">
                    <p class="line-clamp-2">{{ $t(currentMode.label) }}</p>
                </TooltipContent>
            </Tooltip>
        </TooltipProvider>
    </ClientOnly>
</template>
