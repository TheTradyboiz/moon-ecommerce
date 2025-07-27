import { z } from "zod";

export default function () {
    const { t } = useI18n();

    const AddAddressSchema = computed(() =>
        z.object({
            firstName: z.string().min(1, {
                error: t(
                    "models.users.add_address.fields.first_name.required_error",
                ),
            }),
            lastName: z.string().min(1, {
                error: t(
                    "models.users.add_address.fields.last_name.required_error",
                ),
            }),
            phone: z
                .string()
                .min(1, {
                    error: t(
                        "models.users.add_address.fields.phone.required_error",
                    ),
                })
                .refine(
                    (value) =>
                        CONSTANTS.VALIDATION.PHONE_OR_PHONE_WITH_COUNTRY_CODE_REGEX.test(
                            value,
                        ),
                    {
                        error: t("models.users.add_address.fields.phone.valid"),
                    },
                ),
            country: z.string().min(1, {
                error: t(
                    "models.users.add_address.fields.country.required_error",
                ),
            }),
            state: z.string().min(1, {
                error: t(
                    "models.users.add_address.fields.state.required_error",
                ),
            }),
            city: z.string().min(1, {
                error: t("models.users.add_address.fields.city.required_error"),
            }),
            addressLine: z.string().min(1, {
                error: t(
                    "models.users.add_address.fields.address_line.required_error",
                ),
            }),
            complementaryAddressLine: z.string().optional(),
            company: z.string().optional(),
            postalCode: z.string().optional(),
            isDefault: z.boolean(),
        }),
    );

    return {
        AddAddressSchema,
    };
}
