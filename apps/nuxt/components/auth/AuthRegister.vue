<script setup lang="ts">
    import { useForm } from "vee-validate";
    import { ServerResponseCodes } from "~/types/server-response-codes";
    import type { H3Error } from "h3";

    const { t } = useI18n();
    const modal = useModal();

    const { RegisterSchema } = useRegisterSchema();
    const { handleSubmit } = useForm({
        validationSchema: toTypedSchema(RegisterSchema.value),
        initialValues: {
            firstName: "",
            lastName: "",
            email: "",
            phoneCode: "",
            phoneNumber: "",
            password: "",
            confirmPassword: "",
        },
    });

    const onSubmit = handleSubmit((values) => {
        $fetch("/api/auth/register", {
            method: "POST",
            body: values,
        })
            .then((response) => {
                if (response.code === "user-created") {
                    toast.success(
                        t("auth.register.success.user_created.title"),
                        {
                            description: t(
                                "auth.register.success.user_created.description",
                            ),
                            position: "top-left",
                        },
                    );

                    modal.loadComponent({
                        loader: () =>
                            import(
                                "~/components/auth/modal/AuthLoginModal.vue"
                            ),
                        key: "auth:login",
                    });
                }
            })
            .catch((error: H3Error) => {
                const { ErrorCode } = ServerResponseCodes;

                switch (error.statusMessage) {
                    case ErrorCode.CouldNotResolveRequestIp: {
                        toast.error(
                            t("auth.errors.could_not_resolve_ip.name"),
                            { position: "top-left" },
                        );
                        break;
                    }
                    case ErrorCode.EmailAlreadyInUse: {
                        toast.error(
                            t("auth.errors.email_already_in_use.name"),
                            {
                                description: t(
                                    "auth.errors.email_already_in_use.description",
                                ),
                                position: "top-left",
                            },
                        );
                        break;
                    }
                    case ErrorCode.PasswordsDoNotMatch: {
                        toast.error(
                            t("auth.errors.passwords_do_not_match.name"),
                            {
                                description: t(
                                    "auth.errors.passwords_do_not_match.description",
                                ),
                                position: "top-left",
                            },
                        );
                        break;
                    }
                    case ErrorCode.UserCreateError: {
                        toast.error(t("auth.errors.user_create_error.name"), {
                            description: t(
                                "auth.errors.user_create_error.description",
                            ),
                            position: "top-left",
                        });

                        break;
                    }
                    case ErrorCode.TooManyRequests: {
                        toast.error(t("auth.errors.too_many_requests.name"), {
                            description: t(
                                "auth.errors.too_many_requests.description",
                            ),
                            position: "top-left",
                        });
                        break;
                    }
                    default:
                        console.error(error);
                }
            });
    });
</script>

<template>
    <form class="space-y-4" @submit="onSubmit">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <FormField v-slot="{ componentField }" name="firstName">
                <FormItem>
                    <FormLabel>{{
                        $t("auth.register.fields.first_name.label")
                    }}</FormLabel>
                    <FormControl>
                        <Input
                            type="text"
                            placeholder="John"
                            autocomplete="given-name"
                            v-bind="componentField"
                        />
                    </FormControl>
                    <FormDescription>
                        {{ $t("auth.register.fields.first_name.description") }}
                    </FormDescription>
                    <FormMessage />
                </FormItem>
            </FormField>

            <FormField v-slot="{ componentField }" name="lastName">
                <FormItem>
                    <FormLabel>{{
                        $t("auth.register.fields.last_name.label")
                    }}</FormLabel>
                    <FormControl>
                        <Input
                            type="text"
                            placeholder="Doe"
                            autocomplete="family-name"
                            v-bind="componentField"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            </FormField>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
            <FormField v-slot="{ componentField }" name="email">
                <FormItem>
                    <FormLabel>{{
                        $t("auth.register.fields.email.label")
                    }}</FormLabel>
                    <FormControl>
                        <Input
                            type="text"
                            placeholder="johndoe@example.com"
                            autocomplete="email"
                            v-bind="componentField"
                        />
                    </FormControl>
                    <FormDescription>
                        {{ $t("auth.register.fields.email.description") }}
                    </FormDescription>
                    <FormMessage />
                </FormItem>
            </FormField>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
            <FormField v-slot="{ componentField }" name="password">
                <FormItem>
                    <FormLabel>{{
                        $t("auth.register.fields.password.label")
                    }}</FormLabel>
                    <FormControl>
                        <Input
                            type="password"
                            placeholder="**********"
                            autocomplete="new-password"
                            v-bind="componentField"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            </FormField>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
            <FormField v-slot="{ componentField }" name="confirmPassword">
                <FormItem>
                    <FormLabel>{{
                        $t("auth.register.fields.confirm.label")
                    }}</FormLabel>
                    <FormControl>
                        <Input
                            type="password"
                            placeholder="**********"
                            autocomplete="off"
                            v-bind="componentField"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            </FormField>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <FormField v-slot="{ componentField }" name="phoneCode">
                <FormItem>
                    <FormLabel>{{
                        $t("auth.register.fields.phone.code.label")
                    }}</FormLabel>
                    <FormControl>
                        <Input
                            type="text"
                            placeholder="+57"
                            autocomplete="tel-country-code"
                            v-bind="componentField"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            </FormField>

            <FormField v-slot="{ componentField }" name="phoneNumber">
                <FormItem>
                    <FormLabel>{{
                        $t("auth.register.fields.phone.phone_number.label")
                    }}</FormLabel>
                    <FormControl>
                        <Input
                            type="text"
                            placeholder="123456789"
                            autocomplete="tel-local"
                            v-bind="componentField"
                        />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            </FormField>
        </div>

        <Button type="submit" class="w-full"> Submit </Button>
    </form>
</template>
