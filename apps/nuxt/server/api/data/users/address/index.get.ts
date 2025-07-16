type SuccessCode = "address-sent";

export default defineWrappedResponseHandler(
    async (): ServerResponse.Async<SuccessCode> => {
        return {
            code: "address-sent",
        };
    },
);
