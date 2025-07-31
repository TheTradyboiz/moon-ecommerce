type SuccessCode = "collection-sent";

export default defineWrappedResponseHandler(
    async (event): ServerResponse.Async<SuccessCode> => {
        return {
            code: "collection-sent",
        };
    },
);
