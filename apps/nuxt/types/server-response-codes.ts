export const ServerResponseCodes = {
    ErrorCode: {
        PasswordsDoNotMatch: "passwords_do_not_match_error",
        EmailAlreadyInUse: "email_already_in_use_error",
        UserCreateError: "user_create_error",
        TooManyRequests: "too_many_requests",
        CouldNotResolveRequestIp: "could_not_resolve_request_ip",
        UserNotExists: "user_not_exists_error",
        IncorrectPassword: "incorrect_password_error",
    },
    MiddlewareRouteError: {
        NotEnoughPermissions: "not_enough_permissions",
    },
} as const;
