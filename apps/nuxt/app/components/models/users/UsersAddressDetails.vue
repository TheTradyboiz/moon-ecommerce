<script setup lang="ts">
    interface Props {
        address: ChangeProperties<
            Models.User.Address.Select,
            {
                createdAt: Date | string;
                updatedAt: Date | string;
            }
        >;
    }

    defineProps<Props>();
</script>

<template>
    <div class="flex flex-col gap-1">
        <p class="text-gray-600 dark:text-gray-300">
            {{ address.addressLine }}
        </p>
        <div
            class="text-gray-500 dark:text-gray-400 flex flex-col gap-1 text-sm"
        >
            <span v-if="address.complementaryAddressLine">
                {{ address.complementaryAddressLine }}
            </span>
            <span>{{
                `${address.country}, ${address.state}, ${address.city}`
            }}</span>
            <span v-if="address.company">
                {{
                    `${address.company}${
                        address.postalCode ? `, #${address.postalCode}` : ""
                    }`
                }}
            </span>
        </div>
    </div>
</template>
