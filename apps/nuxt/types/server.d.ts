import type { ServerResponseCodes } from "~/types/server-response-codes";
import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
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

        namespace Image {
            type Insert = InferInsertModel<typeof tables.images>;

            type Select = InferSelectModel<typeof tables.images>;

            type Base = Prettify<
                ChangeProperties<Models.Image.Select, { image: Branded.Base64 }>
            >;
        }

        type Rating = {
            average: number;
            count: number;
        };

        namespace Collection {
            type Translation = Pick<
                InferSelectModel<typeof tables.collectionsTranslations>,
                "name" | "description" | "locale"
            >;

            type Base = Prettify<
                InferSelectModel<typeof tables.collections> & {
                    translations: Models.Collection.Translation[];
                    ratings: Models.Rating;
                }
            >;
        }

        namespace Category {
            type Translation = Pick<
                InferSelectModel<typeof tables.categoriesTranslations>,
                "name" | "description" | "locale"
            >;

            type Base = Prettify<
                InferSelectModel<typeof tables.categories> & {
                    translations: Models.Category.Translation[];
                }
            >;

            type Localized = Prettify<
                InferSelectModel<typeof tables.categories> & {
                    translations: Models.Category.Translation;
                }
            >;
        }

        namespace Product {
            type SpecsTableLabelRow = {
                labelRow: true;
                labels: string[];
            };

            type SpecsTableRow = {
                labelRow: never;
                [key: string]: string | number | boolean;
            };

            type SpecsTable = {
                type: "table";
                data: [
                    Models.Product.SpecsTableLabelRow,
                    ...Models.Product.SpecsTableRow[],
                ];
            };

            type SpecsChart = {
                type: "chart";
                data: { labels: string[]; values: number[] };
            };

            type SpecsList = {
                type: "list";
                data: string[];
            };

            type SpecsSection = {
                type: "section";
                data: Record<string, string>;
            };

            type Specs =
                | Models.Product.SpecsTable
                | Models.Product.SpecsChart
                | Models.Product.SpecsList
                | Models.Product.SpecsSection;

            type Translation = ChangeProperties<
                Pick<
                    InferSelectModel<typeof tables.productsTranslations>,
                    | "name"
                    | "description"
                    | "locale"
                    | "specs"
                    | "longDescription"
                >,
                { specs: Models.Product.Specs[] | null }
            >;

            type Base = Prettify<
                InferSelectModel<typeof tables.products> & {
                    categories: Models.Category.Base[];
                    ratings: Models.Rating;
                    translations: Models.Product.Translation[];
                }
            >;

            type CardProduct = Prettify<
                ChangeProperties<
                    Models.Product.Base & {
                        mainImage: Models.Image.Base;
                        imageCount: number;
                    },
                    { fullPrice: currency; discount: currency }
                >
            >;
        }

        namespace ShoppingBag {
            type Insert = InferInsertModel<typeof tables.shoppingBag>;
        }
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
