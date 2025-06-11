<script setup lang="ts">
    import { useForm } from "vee-validate";

    const { t } = useI18n();
    const { open } = useModal();

    const { LoginSchema } = useLoginSchema();
    const { handleSubmit } = useForm({
        validationSchema: toTypedSchema(LoginSchema.value),
        initialValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = handleSubmit((values) => {
        console.log(values);
    });
</script>

<template>
    <form class="space-y-4" @submit="onSubmit">
        <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
            <FormField v-slot="{ componentField }" name="email">
                <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                        <Input
                            type="email"
                            placeholder="JohnDoe@example.com"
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
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                        <Input
                            type="password"
                            placeholder="**********"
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
