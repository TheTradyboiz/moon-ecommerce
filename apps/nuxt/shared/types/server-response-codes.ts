export const ServerResponseCodes = {
    ErrorCode: {
        PasswordsDoNotMatch: "passwords_do_not_match_error",
        EmailAlreadyInUse: "email_already_in_use_error",
        UserCreateError: "user_create_error",
        TooManyRequests: "too_many_requests",
        CouldNotResolveRequestIp: "could_not_resolve_request_ip",
        UserNotExists: "user_not_exists_error",
        IncorrectPassword: "incorrect_password_error",
        UnAuthorized: "unauthorized",
        NoFormDataReceived: "no_form_data_received",
        InvalidData: "invalid_data",
        InsertError: "insert_error",
        DeleteError: "delete_error",
        InsertShoppingBagError: "insert_shopping_bag_error",
        ObjectNotFound: "object_not_found",
        ImageInUse: "image_in_use",
        InternalServerError: "internal_server_error",
    },
    MiddlewareRouteError: {
        NotEnoughPermissions: "not_enough_permissions",
    },
} as const;
