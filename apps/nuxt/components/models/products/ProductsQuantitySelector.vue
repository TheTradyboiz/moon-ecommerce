<script setup lang="ts">
    import { Minus, Plus } from "lucide-vue-next";

    interface Props {
        maxQuantity: number;
        minQuantity?: number;
        label?: boolean;
    }

    const props = withDefaults(defineProps<Props>(), {
        minQuantity: 1,
        label: true,
    });

    const modelValue = defineModel<number>({ default: 1 });

    function increment() {
        if (modelValue.value < props.maxQuantity) {
            modelValue.value++;
        }
    }

    function decrement() {
        if (modelValue.value > props.minQuantity) {
            modelValue.value--;
        }
    }
</script>

<template>
    <div class="flex items-center justify-between h-10">
        <Label v-if="label" class="text-lg font-semibold">{{
            $t("models.products.quantity")
        }}</Label>
        <div class="flex items-center space-x-6">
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
