<script setup lang="ts">
    import { Minus, Plus } from "lucide-vue-next";

    interface Props {
        modelValue: number;
        maxQuantity: number;
        minQuantity?: number;
    }

    const props = withDefaults(defineProps<Props>(), { minQuantity: 1 });
    const emit = defineEmits<{ "update:modelValue": [value: number] }>();

    const { t } = useI18n({ useScope: "local" });

    function increment() {
        if (props.modelValue < props.maxQuantity)
            emit("update:modelValue", props.modelValue + 1);
    }

    function decrement() {
        if (props.modelValue > props.minQuantity)
            emit("update:modelValue", props.modelValue - 1);
    }
</script>

<template>
    <div class="flex items-center justify-between">
        <Label class="text-lg font-semibold">{{
            t("label")
        }}</Label>
        <div class="flex items-center space-x-3">
            <Button
                variant="outline"
                size="icon"
                class="size-10 bg-transparent"
                :disabled="modelValue <= minQuantity"
                @click="decrement"
            >
                <Minus />
            </Button>

            <div class="h-16 text-center flex items-center select-none">
                <span class="text-xl font-bold">
                    {{ modelValue }}
                </span>
            </div>

            <Button
                variant="outline"
                class="size-10 bg-transparent"
                :disabled="modelValue === maxQuantity"
                @click="increment"
            >
                <Plus />
            </Button>
        </div>
    </div>
</template>

<i18n lang="yaml">
en-US:
    label: "Quantity"

es-ES:
    label: "Cantidad"
</i18n>
