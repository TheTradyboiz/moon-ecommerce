import { ServerResponseCodes } from "#shared/types/server-response-codes";
import type { ExternalToast } from "vue-sonner";
import type { H3Error } from "h3";

type ToastNotification = {
    title: string;
    description: string;
};

type ServerResponseNotification = {
    [K in ServerResponse.ErrorType]?: Partial<ToastNotification>;
};

type Props = ExternalToast & { title?: string } & {
    handler?: ServerResponseNotification;
};

export default function () {
    const { t } = useI18n();

    function handle<T extends { statusMessage: H3Error["statusMessage"] }>(
        error: H3Error | T,
        props?: Props,
    ) {
        const { ErrorCode } = ServerResponseCodes;
        const { title, handler, ...options } = props ?? {};

        // TODO: refactor

        switch (error.statusMessage) {
            case ErrorCode.TooManyRequests:
                toast.error(
                    handler?.[ErrorCode.TooManyRequests]?.title ||
                        title ||
                        t("auth.errors.too_many_requests.name"),
                    {
                        description:
                            handler?.[ErrorCode.TooManyRequests]?.description ||
                            t("auth.errors.too_many_requests.description"),
                        position: "top-left",
                        ...options,
                    },
                );
                break;
            case ErrorCode.CouldNotResolveRequestIp:
                toast.error(
                    handler?.[ErrorCode.CouldNotResolveRequestIp]?.title ||
                        title ||
                        t("auth.errors.could_not_resolve_ip.name"),
                    {
                        description:
                            handler?.[ErrorCode.CouldNotResolveRequestIp]
                                ?.description,
                        position: "top-left",
                        ...options,
                    },
                );
                break;
            case ErrorCode.UserNotExists:
                toast.error(
                    handler?.[ErrorCode.UserNotExists]?.title ||
                        title ||
                        t("auth.errors.user_not_exists.name"),
                    {
                        description:
                            handler?.[ErrorCode.UserNotExists]?.description ||
                            t("auth.errors.user_not_exists.description"),
                        position: "top-left",
                        ...options,
                    },
                );
                break;
            case ErrorCode.IncorrectPassword:
                toast.error(
                    handler?.[ErrorCode.IncorrectPassword]?.title ||
                        title ||
                        t("auth.errors.incorrect_password.name"),
                    {
                        description:
                            handler?.[ErrorCode.IncorrectPassword]?.description,
                        position: "top-left",
                        ...options,
                    },
                );
                break;
            case ErrorCode.NoFormDataReceived:
                toast.error(
                    handler?.[ErrorCode.NoFormDataReceived]?.title ||
                        title ||
                        t("models.images.create.errors.no_form_data"),
                    {
                        description:
                            handler?.[ErrorCode.NoFormDataReceived]
                                ?.description,
                        position: "top-left",
                        ...options,
                    },
                );
                break;
            case ErrorCode.InvalidData:
                toast.error(
                    handler?.[ErrorCode.InvalidData]?.title ||
                        title ||
                        t("models.images.create.errors.invalid_data"),
                    {
                        description:
                            handler?.[ErrorCode.InvalidData]?.description,
                        position: "top-left",
                        ...options,
                    },
                );
                break;
            case ErrorCode.InsertError:
                toast.error(
                    handler?.[ErrorCode.InsertError]?.title ||
                        title ||
                        t("models.images.create.errors.insert_error"),
                    {
                        description:
                            handler?.[ErrorCode.InsertError]?.description,
                        ...options,
                    },
                );
                break;
            case ErrorCode.EmailAlreadyInUse:
                toast.error(
                    handler?.[ErrorCode.EmailAlreadyInUse]?.title ||
                        title ||
                        t("auth.errors.email_already_in_use.name"),
                    {
                        description:
                            handler?.[ErrorCode.EmailAlreadyInUse]
                                ?.description ||
                            t("auth.errors.email_already_in_use.description"),
                        position: "top-left",
                        ...options,
                    },
                );
                break;
            case ErrorCode.PasswordsDoNotMatch:
                toast.error(
                    handler?.[ErrorCode.PasswordsDoNotMatch]?.title ||
                        title ||
                        t("auth.errors.passwords_do_not_match.name"),
                    {
                        description:
                            handler?.[ErrorCode.PasswordsDoNotMatch]
                                ?.description ||
                            t("auth.errors.passwords_do_not_match.description"),
                        position: "top-left",
                        ...options,
                    },
                );
                break;
            case ErrorCode.UserCreateError:
                toast.error(
                    handler?.[ErrorCode.UserCreateError]?.title ||
                        title ||
                        t("auth.errors.user_create_error.name"),
                    {
                        description:
                            handler?.[ErrorCode.UserCreateError]?.description ||
                            t("auth.errors.user_create_error.description"),
                        position: "top-left",
                        ...options,
                    },
                );
                break;
            case ErrorCode.UnAuthorized:
                toast.error(
                    handler?.[ErrorCode.UnAuthorized]?.title ||
                        title ||
                        t("auth.errors.unauthorized.name"),
                    {
                        description:
                            handler?.[ErrorCode.UnAuthorized]?.description ||
                            t("auth.errors.unauthorized.description"),
                        ...options,
                    },
                );
                break;
            case ErrorCode.AddressNotFound:
                toast.error(
                    handler?.[ErrorCode.AddressNotFound]?.title ||
                        title ||
                        t("models.orders.errors.address_not_found.title"),
                    {
                        description:
                            handler?.[ErrorCode.AddressNotFound]?.description ||
                            t(
                                "models.orders.errors.address_not_found.description",
                            ),
                    },
                );
                break;
            case ErrorCode.EmptyCart:
                toast.error(
                    handler?.[ErrorCode.EmptyCart]?.title ||
                        title ||
                        t("models.orders.errors.empty_cart.title"),
                    {
                        description:
                            handler?.[ErrorCode.EmptyCart]?.description ||
                            t("models.orders.errors.empty_cart.description"),
                    },
                );
                break;
            case ErrorCode.OrderMixedCurrencies:
                toast.error(
                    handler?.[ErrorCode.OrderMixedCurrencies]?.title ||
                        title ||
                        t("models.orders.errors.invalid_currency.title"),
                    {
                        description:
                            handler?.[ErrorCode.OrderMixedCurrencies]
                                ?.description ||
                            t(
                                "models.orders.errors.invalid_currency.description",
                            ),
                    },
                );
                break;
            default:
                console.error(error);
        }
    }

    return {
        handle,
    };
}
