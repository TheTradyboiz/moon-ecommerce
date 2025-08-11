declare module "h3" {
    interface H3Error {
        statusMessage?: Server.ErrorType;
    }

    function createError(
        input:
            | string
            | (Partial<H3Error<unknown>> & {
                  status?: number;
                  statusText?: string;
                  statusMessage?: ServerResponse.ErrorType;
              }),
    ): H3Error<unknown>;
}

export {};
