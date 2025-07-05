<script setup lang="ts">
    import { ServerResponseCodes } from "~/types/server-response-codes";
    import { useForm } from "vee-validate";
    import type { H3Error } from "h3";

    const { t } = useI18n();
    const modal = useModal();

    const { fetch } = useUserSession();

    const { LoginSchema } = useLoginSchema();
    const { handleSubmit } = useForm({
        validationSchema: toTypedSchema(LoginSchema.value),
        initialValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = handleSubmit((values) => {
        $fetch("/api/auth/login", {
            method: "POST",
            body: values,
        })
            .then((response) => {
                if (response.code === "user-logged") {
                    toast.success("User logged");
                    modal.open.value = false;
                    fetch();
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
                    case ErrorCode.TooManyRequests: {
                        toast.error(t("auth.errors.too_many_requests.name"), {
                            description: t(
                                "auth.errors.too_many_requests.description",
                            ),
                            position: "top-left",
                        });
                        break;
                    }
                    case ErrorCode.UserNotExists: {
                        toast.error(t("auth.errors.user_not_exists.name"), {
                            description: t(
                                "auth.errors.user_not_exists.description",
                            ),
                            position: "top-left",
                        });

                        break;
                    }
                    case ErrorCode.IncorrectPassword: {
                        toast.error(t("auth.errors.incorrect_password.name"), {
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
        <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
            <FormField v-slot="{ componentField }" name="email">
                <FormItem>
                    <FormLabel>{{
                        $t("auth.register.fields.email.label")
                    }}</FormLabel>
                    <FormControl>
                        <Input
                            type="email"
                            placeholder="JohnDoe@****.com"
                            autocomplete="email"
                            v-bind="componentField"
                        />
                    </FormControl>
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
                            autocomplete="current-password"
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
