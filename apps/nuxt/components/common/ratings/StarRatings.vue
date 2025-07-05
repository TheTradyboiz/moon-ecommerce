<script setup lang="ts">
    import { Star } from "lucide-vue-next";

    interface Props {
        average: number;
        count: number;
    }

    defineProps<Props>();

    const { t } = useI18n({ useScope: "local" });
</script>

<template>
    <div class="flex gap-2">
        <div class="flex items-center">
            <template v-for="i in 5" :key="i">
                <Star
                    v-if="Math.floor(average) >= i"
                    class="size-4 fill-yellow-400 text-yellow-400"
                />
                <Star
                    v-else-if="Math.ceil(average) === i && average % 1 !== 0"
                    class="size-4 fill-yellow-400 text-yellow-400"
                    style="clip-path: inset(0 50% 0 0)"
                />
                <Star v-else class="size-4 text-gray-200" />
            </template>
        </div>

        <div class="flex items-center gap-1">
            <span class="text-sm font-medium text-gray-700">
                {{ average.toFixed(1) }}
            </span>
            <span class="text-xs text-gray-500 dark:text-gray-400  ml-1">
                ({{ count }} {{ count === 1 ? t("review") : t("reviews") }})
            </span>
        </div>
    </div>
</template>

<i18n lang="yaml">
en-US:
    review: "Review"
    reviews: "Reviews"

es-ES:
    review: "Reseña"
    reviews: "Reseñas"
</i18n>
