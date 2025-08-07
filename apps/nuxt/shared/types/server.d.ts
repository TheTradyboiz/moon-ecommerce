import type { ServerResponseCodes } from "#shared/types/server-response-codes";
import type currency from "currency.js";
import type {
    InferEnum,
    InferInsertModel,
    InferSelectModel,
} from "drizzle-orm";
import type { LucideProps } from "lucide-vue-next";
import type { FunctionalComponent, HTMLAttributes } from "vue";

declare global {
    namespace ServerResponse {
        type ErrorType
            = (typeof ServerResponseCodes.ErrorCode)[keyof typeof ServerResponseCodes.ErrorCode];

        type Response<
            SuccessCode extends string,
            Schema extends object = object,
        > = { code: SuccessCode } & Schema;

        type Async<
            SuccessCode extends string,
            Schema extends object = object,
        > = Promise<Response<SuccessCode, Schema>>;
    }

    namespace Models {
        interface PaginationMeta {
            totalPages: number;
            total: number;
            page: number;
            pageSize: number;
        }

        namespace Image {
            type Preset = "thumbnail" | "card" | "full" | "hero" | "normal";

            type Insert = InferInsertModel<typeof tables.images>;

            type Select = InferSelectModel<typeof tables.images>;

            type Base = Prettify<
                Pick<Models.Image.Select, "id" | "createdAt"> & {
                    image: Branded.Base64;
                }
            >;
        }

        interface Rating {
            average: number;
            count: number;
        }

        namespace Currency {
            type Types = InferEnum<typeof tables.currency>;
        }

        namespace Collection {
            namespace Translation {
                type Insert = InferSelectModel<
                    typeof tables.collectionsTranslations
                >;

                type Base = Pick<
                    Models.Collection.Translation.Insert,
                    "name" | "description" | "longDescription" | "locale"
                >;
            }

            type Base = Prettify<
                InferSelectModel<typeof tables.collections> & {
                    translations: Models.Collection.Translation[];
                    ratings: Models.Rating;
                }
            >;

            type Status = InferEnum<typeof tables.collectionStatus>;
        }

        namespace Category {
            type Select = InferSelectModel<typeof tables.categories>;

            type Translation = Pick<
                InferSelectModel<typeof tables.categoriesTranslations>,
                "name" | "description" | "locale"
            >;

            type Base = Prettify<
                Models.Category.Select & {
                    translations: Models.Category.Translation[];
                }
            >;

            type Localized = Prettify<
                Models.Category.Select & {
                    translations: Models.Category.Translation;
                }
            >;
        }

        namespace Product {
            namespace Specs {
                interface Meta {
                    label: string;
                    title: string;
                    description?: string;
                }

                interface TableLabelRow {
                    labelRow: true;
                    labels: string[];
                }

                interface TableRow {
                    labelRow: never;
                    [key: string]: string | number | boolean;
                }

                type Table = {
                    type: "table";
                    data: [
                        Models.Product.Specs.TableLabelRow,
                        ...Models.Product.Specs.TableRow[],
                    ];
                } & Models.Product.Specs.Meta;

                interface ChartDataset {
                    label: string;
                    values: number[];
                    color?: string;
                }

                type Chart = {
                    type: "chart";
                    data: { labels: string[]; datasets: ChartDataset[] };
                } & Models.Product.Specs.Meta;

                type List = {
                    type: "list";
                    data: string[];
                } & Models.Product.Specs.Meta;

                type Section = {
                    type: "section";
                    data: Record<string, string>;
                } & Models.Product.Specs.Meta;

                type Union = Prettify<
                    | Models.Product.Specs.Table
                    | Models.Product.Specs.Chart
                    | Models.Product.Specs.List
                    | Models.Product.Specs.Section
                >;
            }

            namespace Translation {
                type Select = InferSelectModel<
                    typeof tables.productsTranslations
                >;

                type Base = ChangeProperties<
                    Pick<
                        Models.Product.Translation.Select,
                        | "name"
                        | "description"
                        | "locale"
                        | "specs"
                        | "longDescription"
                    >,
                    { specs: Models.Product.Specs.Union[] | null }
                >;
            }

            type Base = Prettify<
                InferSelectModel<typeof tables.products> & {
                    categories: Models.Category.Base[];
                    ratings: Models.Rating;
                    translations: Models.Product.Translation.Base[];
                }
            >;

            type CardProduct = Prettify<
                ChangeProperties<
                    Models.Product.Base & {
                        mainImage: Models.Image.Base;
                        imageCount: number;
                        favorite: boolean;
                    },
                    { discount: number }
                >
            >;
        }

        namespace ShoppingBag {
            type Insert = InferInsertModel<typeof tables.shoppingBag>;
            type Select = InferSelectModel<typeof tables.shoppingBag>;
        }

        namespace User {
            type Insert = InferInsertModel<typeof tables.users>;

            type Select = InferSelectModel<typeof tables.users>;

            type Roles = InferEnum<typeof tables.userRole>;

            namespace Address {
                type Insert = InferInsertModel<typeof tables.userAddresses>;

                type Select = InferSelectModel<typeof tables.userAddresses>;
            }
        }

        namespace Order {
            namespace Product {
                type Insert = InferInsertModel<typeof tables.ordersProducts>;
                type Select = InferSelectModel<typeof tables.ordersProducts>;
            }

            namespace Annotation {
                type Select = InferSelectModel<
                    typeof tables.orderAnnotationsTranslations
                >;
            }

            type Select = InferSelectModel<typeof tables.orders>;

            interface StatusInformation {
                label: string;
                class: HTMLAttributes["class"];
                icon: FunctionalComponent<LucideProps>;
            }

            type CardOrder = Prettify<
                Models.Order.Select & {
                    product: Prettify<
                        Omit<Models.Product.Base, "categories" | "ratings"> & {
                            mainImage: Models.Image.Base;
                        }
                    >;
                    itemCount: number;
                    total: currency;
                    currency: Models.Currency.Types;
                    statusInfo: Models.Order.StatusInformation;
                }
            >;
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

export { };
