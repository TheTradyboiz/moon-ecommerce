<script setup lang="ts">
    import type { z } from "zod";

    const { RegisterSchema } = useRegisterSchema();

    function handleSubmit(values: z.infer<typeof RegisterSchema.value>) {
        console.log(values);
    }
</script>

<template>
    <AutoForm
        class="space-y-4"
        :schema="RegisterSchema"
        :field-config="{
            firstName: {
                label: $t('auth.register.fields.first_name.label'),
                description: $t('auth.register.fields.first_name.description'),
                inputProps: {
                    autocomplete: 'given-name',
                },
            },
            lastName: {
                label: $t('auth.register.fields.last_name.label'),
                inputProps: {
                    autocomplete: 'family-name',
                },
            },
            email: {
                label: $t('auth.register.fields.email.label'),
                description: $t('auth.register.fields.email.description'),
                inputProps: {
                    type: 'email',
                    autocomplete: 'email',
                },
            },
            phone: {
                code: {
                    label: $t('auth.register.fields.phone.code.label'),
                    inputProps: {
                        type: 'text',
                        autocomplete: 'tel-country-code',
                    },
                },
                phoneNumber: {
                    label: $t('auth.register.fields.phone.phone_number.label'),
                    inputProps: {
                        type: 'text',
                        autocomplete: 'tel-local',
                    },
                },
            },
            password: {
                label: $t('auth.register.fields.password.label'),
                inputProps: {
                    type: 'password',
                    autocomplete: 'new-password',
                },
            },
            confirmPassword: {
                label: $t('auth.register.fields.confirm.label'),
                inputProps: {
                    type: 'password',
                    autocomplete: 'off',
                },
            },
        }"
        @submit="handleSubmit"
    >
        <slot />
    </AutoForm>
</template>
