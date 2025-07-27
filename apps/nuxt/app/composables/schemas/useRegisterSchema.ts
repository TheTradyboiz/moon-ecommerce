import { z } from "zod";

export default function () {
    const { t } = useI18n();

    const RegisterSchema = computed(() =>
        z
            .object({
                firstName: z.string().min(1, {
                    message: t(
                        "auth.register.fields.first_name.required_error",
                    ),
                }),
                lastName: z.string().optional(),
                email: z
                    .email({ error: t("auth.register.fields.email.valid") })
                    .min(1, {
                        message: t("auth.register.fields.email.required_error"),
                    }),
                phoneCode: z
                    .string()
                    .min(1, {
                        message: t(
                            "auth.register.fields.phone.code.required_error",
                        ),
                    })
                    .regex(CONSTANTS.VALIDATION.PHONE_COUNTRY_CODE_REGEX, {
                        message: t("auth.register.fields.phone.code.valid"),
                    }),
                phoneNumber: z
                    .string()
                    .min(1, {
                        message: t(
                            "auth.register.fields.phone.phone_number.required_error",
                        ),
                    })
                    .regex(CONSTANTS.VALIDATION.PHONE_REGEX, {
                        message: t(
                            "auth.register.fields.phone.phone_number.valid",
                        ),
                    }),
                password: z
                    .string()
                    .min(1, {
                        message: t(
                            "auth.register.fields.password.required_error",
                        ),
                    })
                    .min(CONSTANTS.VALIDATION.MIN_PASSWORD_LENGTH, {
                        message: t("auth.register.fields.password.length", {
                            length: CONSTANTS.VALIDATION.MIN_PASSWORD_LENGTH,
                        }),
                    }),
                confirmPassword: z.string().min(1, {
                    message: t("auth.register.fields.confirm.required_error"),
                }),
            })
            .strict()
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
