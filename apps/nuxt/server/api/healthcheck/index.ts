export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<"server-running"> => {
        const requestIP = getClientIP(event);

        if (await isRateLimited(requestIP, "healthcheck")) {
            throw createError({
                statusCode: 400,
                statusMessage: "too_many_requests",
            });
        }

        return {
            code: "server-running",
        };
    },
);
