import { ServerResponseCodes } from "~/types/server-response-codes";
import type { ExternalToast } from "vue-sonner";
import type { H3Error } from "h3";

export default function () {
    const { t } = useI18n();

    function handle(
        error: H3Error,
        props?: ExternalToast & { title?: string },
    ) {
        const { ErrorCode } = ServerResponseCodes;
        const { title, ...options } = props ?? {};

        switch (error.statusMessage) {
            case ErrorCode.TooManyRequests:
                toast.error(title || t("auth.errors.too_many_requests.name"), {
                    description: t("auth.errors.too_many_requests.description"),
                    position: "top-left",
                    ...options,
                });

                break;

            case ErrorCode.CouldNotResolveRequestIp:
                toast.error(
                    title || t("auth.errors.could_not_resolve_ip.name"),
                    {
                        position: "top-left",
                        ...options,
                    },
                );

                break;

            case ErrorCode.UserNotExists:
                toast.error(title || t("auth.errors.user_not_exists.name"), {
                    description: t("auth.errors.user_not_exists.description"),
                    position: "top-left",
                    ...options,
                });

                break;

            case ErrorCode.IncorrectPassword:
                toast.error(title || t("auth.errors.incorrect_password.name"), {
                    position: "top-left",
                    ...options,
                });

                break;

            case ErrorCode.NoFormDataReceived:
                toast.error(
                    title || t("models.images.create.errors.no_form_data"),
                    {
                        position: "top-left",
                        ...options,
                    },
                );

                break;

            case ErrorCode.InvalidData:
                toast.error(
                    title || t("models.images.create.errors.invalid_data"),
                    {
                        position: "top-left",
                        ...options,
                    },
                );
                break;

            case ErrorCode.InsertError:
                toast.error(
                    title || t("models.images.create.errors.insert_error"),
                    { ...options },
                );

                break;

            case ErrorCode.EmailAlreadyInUse:
                toast.error(
                    title || t("auth.errors.email_already_in_use.name"),
                    {
                        description: t(
                            "auth.errors.email_already_in_use.description",
                        ),
                        position: "top-left",
                        ...options,
                    },
                );

                break;

            case ErrorCode.PasswordsDoNotMatch:
                toast.error(
                    title || t("auth.errors.passwords_do_not_match.name"),
                    {
                        description: t(
                            "auth.errors.passwords_do_not_match.description",
                        ),
                        position: "top-left",
                        ...options,
                    },
                );

                break;

            case ErrorCode.UserCreateError:
                toast.error(title || t("auth.errors.user_create_error.name"), {
                    description: t("auth.errors.user_create_error.description"),
                    position: "top-left",
                    ...options,
                });

                break;

            case ErrorCode.UnAuthorized:
                toast.error(title || t("auth.errors.unauthorized.name"), {
                    description: t("auth.errors.unauthorized.description"),
                    ...options,
                });

                break;

            default:
                console.error(error);
        }
    }

    return {
        handle,
    };
}
