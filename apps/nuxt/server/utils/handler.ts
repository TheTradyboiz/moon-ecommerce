import type { EventHandler, EventHandlerRequest } from "h3";
import type { CachedEventHandlerOptions } from "nitropack";
import { H3Error } from "h3";
import { z } from "zod";

export function defineWrappedResponseHandler<T extends EventHandlerRequest, D>(
    handler: EventHandler<T, D>,
): EventHandler<T, D> {
    return defineEventHandler<T>(async (event) => {
        try {
            const response = await handler(event);

            return response;
        }
        catch (error) {
            if (error instanceof z.ZodError) {
                throw createError({
                    statusCode: 400,
                    statusMessage: "invalid_data",
                });
            }

            if (error instanceof H3Error)
                throw createError(error);

            throw createError({
                statusCode: 500,
                statusMessage: "error: internal server error",
            });
        }
    });
}

export function defineWrappedCachedResponseHandler<
    T extends EventHandlerRequest,
    D,
>(
    handler: EventHandler<T, D>,
    options?: CachedEventHandlerOptions,
): EventHandler<T, D> {
    return defineCachedEventHandler<T>(async (event) => {
        try {
            const response = await handler(event);

            return response;
        }
        catch (error) {
            if (error instanceof z.ZodError) {
                throw createError({
                    statusCode: 400,
                    statusMessage: "invalid_data",
                });
            }

            if (error instanceof H3Error)
                throw createError(error);

            throw createError({
                statusCode: 500,
                statusMessage: "error: internal server error",
            });
        }
    }, options);
}
