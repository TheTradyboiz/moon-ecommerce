// Maybe we could use /api/data/collections instead of creating a new one

type SuccessCode = "collection-sent";

export default defineWrappedResponseHandler(
    async (_event): ServerResponse.Async<SuccessCode> => {
        return {
            code: "collection-sent",
        };
    },
);
