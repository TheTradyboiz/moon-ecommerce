import type { ServerResponseCodes } from "~/types/server-response-codes";
import type { InferSelectModel } from "drizzle-orm";
import type currency from "currency.js";

declare global {
    namespace ServerResponse {
        type ErrorType =
            (typeof ServerResponseCodes.ErrorCode)[keyof typeof ServerResponseCodes.ErrorCode];

        type Response<
            SuccessCode extends string,
            Schema extends object = object,
        > = { code: SuccessCode } & Schema;

        type Async<
            SuccessCode extends string,
            Schema extends object = object,
        > = Promise<Response<SuccessCode, Schema>>;

        type MiddlewareRouteError =
            (typeof ServerResponseCodes.MiddlewareRouteError)[keyof typeof ServerResponseCodes.MiddlewareRouteError];
    }

    namespace Models {
        type PaginationMeta = {
            totalPages: number;
            total: number;
            page: number;
            pageSize: number;
        };

        type Image = Prettify<
            Omit<InferSelectModel<typeof tables.images>, "image"> & {
                image: Branded.Base64;
            }
        >;

        type CollectionTranslation = Pick<
            InferSelectModel<typeof tables.collectionsTranslations>,
            "name" | "description" | "locale"
        >;
        type Collection = InferSelectModel<typeof tables.collections> & {
            translations: Models.CollectionTranslation[];
            rating: Models.Rating;
        };

        type CategoryTranslation = Pick<
            InferSelectModel<typeof tables.categoriesTranslations>,
            "name" | "description" | "locale"
        >;

        type Category = Prettify<
            InferSelectModel<typeof tables.categories> & {
                translations: Models.CategoryTranslation[];
            }
        >;

        type LCategory = Prettify<
            InferSelectModel<typeof tables.categories> & {
                translations: Models.CategoryTranslation;
            }
        >;

        type Rating = {
            average: number;
            count: number;
        };

        type ProductTranslation = Pick<
            InferSelectModel<typeof tables.productsTranslations>,
            "name" | "description" | "locale" | "specs"
        >;
        type Product = Prettify<
            InferSelectModel<typeof tables.products> & {
                categories: Models.Category[];
                rating: Models.Rating;
                translations: Models.ProductTranslation[];
            }
        >;
        type LCategoryProduct = Prettify<
            ChangeProperties<
                InferSelectModel<typeof tables.products> & {
                    categories: Models.LCategory[];
                    rating: Models.Rating;
                    translations: Models.ProductTranslation;
                    mainImage: Models.Image;
                },
                { fullPrice: currency; discount: currency }
            >
        >;
    }
}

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
