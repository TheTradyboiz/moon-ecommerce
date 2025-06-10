export const ServerResponseCodes = {
    ErrorCode: {
        PasswordsDoNotMatch: "passwords_do_not_match_error",
        EmailAlreadyInUse: "email_already_in_use_error",
        UserCreateError: "user_create_error",
        TooManyRequests: "too_many_requests",
        CouldNotResolveRequestIp: "could_not_resolve_request_ip",
    },
    MiddlewareRouteError: {
        Message: "message",
    },
} as const;
