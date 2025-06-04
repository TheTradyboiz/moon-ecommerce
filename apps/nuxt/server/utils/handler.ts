import { H3Error, type EventHandler, type EventHandlerRequest } from "h3";

export function defineWrappedResponseHandler<T extends EventHandlerRequest, D>(
    handler: EventHandler<T, D>,
): EventHandler<T, D> {
    return defineEventHandler<T>(async (event) => {
        try {
            const response = await handler(event);

            return response;
        } catch (error) {
            if (error instanceof H3Error) throw createError(error);

            throw createError({
                statusCode: 500,
                statusMessage: "error: internal server error",
            });
        }
    });
}
