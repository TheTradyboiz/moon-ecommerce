import type { H3Event } from "h3";
import process from "node:process";

export function getClientIP(event: H3Event) {
    const requestIP = getRequestIP(event);

    if (!requestIP && process.env.NODE_ENV === "development") {
        return "127.0.0.1";
    }

    if (!requestIP) {
        throw createError({
            statusCode: 400,
            statusMessage: "could_not_resolve_request_ip",
        });
    }

    return requestIP;
}
