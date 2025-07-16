<script setup lang="ts">
    import { useForm } from "vee-validate";

    const { AddAddressSchema } = useAddAddressSchema();

    const { handleSubmit } = useForm({
        validationSchema: toTypedSchema(AddAddressSchema.value),
        initialValues: {
            firstName: "",
            lastName: "",
            phone: "",
            addressLine: "",
            company: "",
            complementaryAddressLine: "",
            city: "",
            country: "",
            postalCode: "",
            state: "",
            isDefault: false,
        },
    });

    const onSubmit = handleSubmit((values) => {
        console.log(values);
    });
</script>

<template>
    <SheetContent>
        <ScrollArea class="h-full">
            <SheetHeader class="flex-shrink-0">
                <SheetTitle />
                <SheetDescription />
            </SheetHeader>

            <div class="pl-4 pr-6 space-y-6">
                <form class="space-y-4" @submit="onSubmit">
                    <div
                        class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start"
                    >
                        <FormField v-slot="{ componentField }" name="firstName">
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.first_name.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.first_name.placeholder',
                                            )
                                        "
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        </FormField>

                        <FormField v-slot="{ componentField }" name="lastName">
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.last_name.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.last_name.placeholder',
                                            )
                                        "
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
                        <FormField v-slot="{ componentField }" name="phone">
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.phone.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.phone.placeholder',
                                            )
                                        "
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormDescription>
                                    {{
                                        $t(
                                            "models.users.add_address.fields.phone.description",
                                        )
                                    }}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
                        <FormField v-slot="{ componentField }" name="country">
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.country.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.country.placeholder',
                                            )
                                        "
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormDescription>
                                    {{
                                        $t(
                                            "models.users.add_address.fields.country.description",
                                        )
                                    }}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </div>

                    <div
                        class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start"
                    >
                        <FormField v-slot="{ componentField }" name="state">
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.state.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.state.placeholder',
                                            )
                                        "
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormDescription>
                                    {{
                                        $t(
                                            "models.users.add_address.fields.state.description",
                                        )
                                    }}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        </FormField>

                        <FormField v-slot="{ componentField }" name="city">
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.city.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.city.placeholder',
                                            )
                                        "
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormDescription>
                                    {{
                                        $t(
                                            "models.users.add_address.fields.city.description",
                                        )
                                    }}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
                        <FormField
                            v-slot="{ componentField }"
                            name="addressLine"
                        >
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.address_line.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.address_line.placeholder',
                                            )
                                        "
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormDescription>
                                    {{
                                        $t(
                                            "models.users.add_address.fields.address_line.description",
                                        )
                                    }}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
                        <FormField
                            v-slot="{ componentField }"
                            name="complementaryAddressLine"
                        >
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.complementary_address_line.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Textarea
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.complementary_address_line.placeholder',
                                            )
                                        "
                                        class="resize-none"
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormDescription>
                                    {{
                                        $t(
                                            "models.users.add_address.fields.complementary_address_line.description",
                                        )
                                    }}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </div>

                    <div
                        class="grid grid-cols-1 md:grid-cols-2 gap-6 items-start"
                    >
                        <FormField v-slot="{ componentField }" name="company">
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.company.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.company.placeholder',
                                            )
                                        "
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormDescription>
                                    {{
                                        $t(
                                            "models.users.add_address.fields.company.description",
                                        )
                                    }}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        </FormField>

                        <FormField
                            v-slot="{ componentField }"
                            name="postalCode"
                        >
                            <FormItem>
                                <FormLabel>{{
                                    $t(
                                        "models.users.add_address.fields.postal_code.label",
                                    )
                                }}</FormLabel>
                                <FormControl>
                                    <Input
                                        type="text"
                                        :placeholder="
                                            $t(
                                                'models.users.add_address.fields.postal_code.placeholder',
                                            )
                                        "
                                        v-bind="componentField"
                                    />
                                </FormControl>
                                <FormDescription>
                                    {{
                                        $t(
                                            "models.users.add_address.fields.postal_code.description",
                                        )
                                    }}
                                </FormDescription>
                                <FormMessage />
                            </FormItem>
                        </FormField>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-1 gap-6">
                        <FormField
                            v-slot="{ value, handleChange }"
                            type="checkbox"
                            name="isDefault"
                        >
                            <FormItem
                                class="flex flex-row items-start gap-x-3 space-y-0 rounded-md border p-4"
                            >
                                <FormControl>
                                    <Checkbox
                                        :model-value="value"
                                        @update:model-value="handleChange"
                                    />
                                </FormControl>
                                <div class="space-y-1 leading-none">
                                    <FormLabel>{{
                                        $t(
                                            "models.users.add_address.fields.is_default.label",
                                        )
                                    }}</FormLabel>
                                    <FormDescription>
                                        {{
                                            $t(
                                                "models.users.add_address.fields.is_default.description",
                                            )
                                        }}
                                    </FormDescription>
                                    <FormMessage />
                                </div>
                            </FormItem>
                        </FormField>
                    </div>

                    <Button type="submit" class="w-full">
                        {{ $t("models.users.add_address.submit") }}
                    </Button>
                </form>

                <Separator />

                <div class="flex space-x-2 justify-end pb-12">
                    <SettingsLocale />
                    <SettingsColorMode :content-props="{ align: 'end' }" />
                </div>
            </div>
        </ScrollArea>
    </SheetContent>
</template>
