import { z } from "zod";

export default function () {
    const MIN_PASSWORD_LENGTH = 6;
    const PHONE_COUNTRY_CODE_REGEX = /^\+\d{1,4}$/;
    const PHONE_NUMBER_REGEX = /^\d{6,15}$/;

    const { t } = useI18n();

    const RegisterSchema = computed(() =>
        z
            .object({
                firstName: z.string({
                    required_error: t(
                        "auth.register.fields.first_name.required_error",
                    ),
                }),
                lastName: z.string().optional(),
                email: z
                    .string({
                        required_error: t(
                            "auth.register.fields.email.required_error",
                        ),
                    })
                    .email({ message: t("auth.register.fields.email.valid") }),
                phone: z
                    .object({
                        code: z
                            .string({
                                required_error: t(
                                    "auth.register.fields.phone.code.required_error",
                                ),
                            })
                            .regex(PHONE_COUNTRY_CODE_REGEX, {
                                message: t(
                                    "auth.register.fields.phone.code.valid",
                                ),
                            }),
                        phoneNumber: z
                            .string({
                                required_error: t(
                                    "auth.register.fields.phone.phone_number.required_error",
                                ),
                            })
                            .regex(PHONE_NUMBER_REGEX, {
                                message: t(
                                    "auth.register.fields.phone.phone_number.valid",
                                ),
                            }),
                    })
                    .describe(t("auth.register.fields.phone.label")),
                password: z
                    .string({
                        required_error: t(
                            "auth.register.fields.password.required_error",
                        ),
                    })
                    .min(MIN_PASSWORD_LENGTH, {
                        message: t("auth.register.fields.password.length", {
                            length: MIN_PASSWORD_LENGTH,
                        }),
                    }),
                confirmPassword: z.string({
                    required_error: t(
                        "auth.register.fields.confirm.required_error",
                    ),
                }),
            })
            .refine((data) => data.password === data.confirmPassword, {
                message:
                    t("auth.register.fields.confirm.match_error") ||
                    "Passwords must match",
                path: ["confirmPassword"],
            }),
    );

    return {
        RegisterSchema,
    };
}
