import { z } from "zod";

export default function () {
    const { t } = useI18n();

    const LoginSchema = computed(() =>
        z
            .object({
                email: z
                    .email({ error: t("auth.register.fields.email.valid") })
                    .min(1, {
                        message: t("auth.register.fields.email.required_error"),
                    }),
                password: z.string().min(1, {
                    message: t("auth.register.fields.password.required_error"),
                }),
            })
            .strict(),
    );

    return {
        LoginSchema,
    };
}
