<script setup lang="ts">
    interface Props {
        mainCurrency: Models.Currency.Types | undefined;
    }

    defineProps<Props>();
</script>

<template>
    <div
        class="mt-4 space-y-2 text-gray-700 dark:text-gray-400 text-sm leading-relaxed"
    >
        <p>
            <span class="font-bold"
                >{{ $t("models.shopping_bag.shipping.title") }}:</span
            >
            {{ $t("models.shopping_bag.shipping.body") }}
        </p>
        <p>
            <span class="font-bold"
                >{{ $t("models.shopping_bag.shipping.how.title") }}:</span
            >
            {{ $t("models.shopping_bag.shipping.how.body") }}
        </p>
        <p>
            <span class="font-bold"
                >{{ $t("models.shopping_bag.shipping.important.title") }}:</span
            >
            {{ $t("models.shopping_bag.shipping.important.body") }}
        </p>
        <p>
            <span class="font-bold"
                >{{ $t("models.shopping_bag.shipping.currency.title") }}:</span
            >
            {{
                $t("models.shopping_bag.shipping.currency.body", {
                    currency: mainCurrency,
                })
            }}
        </p>
        <p>
            <span class="font-bold"
                >{{ $t("models.shopping_bag.shipping.questions.title") }}:</span
            >
            {{ $t("models.shopping_bag.shipping.questions.body") }}
        </p>
    </div>
</template>
