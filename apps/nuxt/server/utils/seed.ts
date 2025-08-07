/**
 * ! README
 *
 * This file is kinda long but,
 * any of these contents will be used outside of here, so, it don't see any
 * problem just keeping all here
 *
 *
 */

import type { InferInsertModel, InferSelectModel } from "drizzle-orm";
import type { NodePgDatabase } from "drizzle-orm/node-postgres";
import process from "node:process";
import * as schema from "@moon-ecommerce/packages-database";
import { consola } from "consola";
import { count } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";

type ProductInsert = InferInsertModel<typeof schema.products>;
type ProductCategoryInsert = InferInsertModel<typeof schema.productCategories>;
type CollectionProductInsert = InferInsertModel<
    typeof schema.collectionsProducts
>;
type CollectionBannerInsert = InferInsertModel<
    typeof schema.collectionsBanners
>;
type ProductImageInsert = InferInsertModel<typeof schema.productImages>;
type CollectionRatingInsert = InferInsertModel<
    typeof schema.collectionsRatings
>;
type ProductRatingInsert = InferInsertModel<typeof schema.productsRatings>;

type Connection = NodePgDatabase<typeof schema> & { $client: string };
type Result<T>
    = | { status: "success"; data: T }
    | { status: "error"; error: unknown };

interface SpecsMeta {
    label: string;
    title: string;
    description?: string;
}

interface SpecsTableLabelRow {
    labelRow: true;
    labels: string[];
}

interface SpecsTableRow {
    labelRow: never;
    [key: string]: string | number | boolean;
}

type SpecsTable = {
    type: "table";
    data: [SpecsTableLabelRow, ...SpecsTableRow[]];
} & SpecsMeta;

interface ChartDataset {
    label: string;
    values: number[];
    color?: string;
}

type SpecsChart = {
    type: "chart";
    data: { labels: string[]; datasets: ChartDataset[] };
} & SpecsMeta;

type SpecsList = {
    type: "list";
    data: string[];
} & SpecsMeta;

type SpecsSection = {
    type: "section";
    data: Record<string, string>;
} & SpecsMeta;

type Specs = SpecsTable | SpecsChart | SpecsList | SpecsSection;

const Locales = {
    en: "en-US",
    es: "es-ES",
} as const;

interface Options {
    minPerSource: number;
    maxPerSource: number;
    minPerTarget: number;
    totalConnections: number;
    allowDuplicates: boolean;
}

interface Args<
    Source extends Record<string, unknown>,
    Target extends Record<string, unknown>,
    SourceKey extends keyof Source,
    TargetKey extends keyof Target,
> {
    sourceItems: Source[];
    targetItems: Target[];
    sourceKey: SourceKey;
    targetKey: TargetKey;
    options: Partial<Options>;
}

function getRandomCount(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomElement<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

export function createRandomMix<
    Source extends Record<string, unknown>,
    Target extends Record<string, unknown>,
    SourceKey extends keyof Source,
    TargetKey extends keyof Target,
>({
    sourceItems,
    targetItems,
    sourceKey,
    targetKey,
    options,
}: Args<Source, Target, SourceKey, TargetKey>) {
    const {
        minPerSource = 1,
        maxPerSource = 3,
        minPerTarget = 1,
        allowDuplicates = false,
    } = options;

    const connections = new Map<Source[SourceKey], Set<Target[TargetKey]>>();
    const reversedConnections = new Map<
        Target[TargetKey],
        Set<Source[SourceKey]>
    >();

    sourceItems.forEach(item => connections.set(item[sourceKey], new Set()));
    targetItems.forEach(item =>
        reversedConnections.set(item[targetKey], new Set()),
    );

    sourceItems.forEach((sourceItem) => {
        const sourceId = sourceItem[sourceKey];
        const targetCount = getRandomCount(minPerSource, maxPerSource);
        const availableTargets = [...targetItems];

        for (let i = 0; i < targetCount && availableTargets.length > 0; i++) {
            const randomIndex = Math.floor(
                Math.random() * availableTargets.length,
            );
            const targetItem = availableTargets[randomIndex];
            const targetId = targetItem[targetKey];

            connections.get(sourceId)?.add(targetId);
            reversedConnections.get(targetId)?.add(sourceId);

            if (!allowDuplicates)
                availableTargets.splice(randomIndex, 1);
        }
    });

    targetItems.forEach((targetItem) => {
        const targetId = targetItem[targetKey];
        const currentConnections = reversedConnections.get(targetId)?.size || 0;

        if (currentConnections < minPerTarget) {
            const needed = minPerTarget - currentConnections;
            const availableSources = sourceItems.filter(
                s => !reversedConnections.get(targetId)?.has(s[sourceKey]),
            );

            for (let i = 0; i < needed && availableSources.length > 0; i++) {
                const sourceItem = getRandomElement(availableSources);
                const sourceId = sourceItem[sourceKey];

                connections.get(sourceId)?.add(targetId);
                reversedConnections.get(targetId)?.add(sourceId);

                const index = availableSources.indexOf(sourceItem);
                availableSources.splice(index, 1);
            }
        }
    });

    const relationshipObjects: Array<{
        [K in SourceKey | TargetKey]: Source[SourceKey] | Target[TargetKey];
    }> = [];

    connections.forEach((targetIds, sourceId) => {
        targetIds.forEach((targetId) => {
            relationshipObjects.push({
                [sourceKey]: sourceId,
                [targetKey]: targetId,
            } as never);
        });
    });

    return {
        relationships: relationshipObjects,
        bySource: connections,
        byTarget: reversedConnections,
        stats: {
            totalConnections: relationshipObjects.length,
            avgPerSource: relationshipObjects.length / sourceItems.length,
            avgPerTarget: relationshipObjects.length / targetItems.length,
        },
    };
}

const LENGTH_COLLECTIONS = 10;
const LENGTH_PRODUCTS = 1000;
const LENGTH_CATEGORIES = 15;

async function safeAsync<T>(operation: () => Promise<T>): Promise<Result<T>> {
    try {
        const data = await operation();
        return { status: "success", data };
    }
    catch (error) {
        return { status: "error", error };
    }
}

function getRandomNumber(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

async function InsertCollections(db: Connection) {
    const [collectionCount] = await db
        .select({ count: count() })
        .from(schema.collections);

    if (collectionCount.count === LENGTH_COLLECTIONS)
        return await db.select().from(schema.collections);

    consola.info("Inserting Collections");

    return await db
        .insert(schema.collections)
        .values(Array.from({ length: LENGTH_COLLECTIONS }).map(() => ({})))
        .onConflictDoNothing()
        .returning();
}

async function InsertCollectionsTranslations(
    db: Connection,
    collections: InferSelectModel<typeof schema.collections>[],
) {
    await safeAsync(() => db.delete(schema.collectionsTranslations));

    consola.info("Inserting CollectionsTranslations");

    await db.transaction(async (tx) => {
        await Promise.all(
            collections.map((collection) => {
                return tx
                    .insert(schema.collectionsTranslations)
                    .values([
                        {
                            name: `Collection Name ${collection.id}`,
                            description: `Collection Description ${collection.id}`,
                            longDescription:
                                "Voluptate sunt anim mollit adipisicing commodo ipsum labore enim ex enim veniam fugiat culpa irure. Ipsum ipsum proident qui qui dolore nisi sunt ullamco ex nulla cillum. Id pariatur fugiat irure laboris commodo qui.",
                            collectionId: collection.id,
                            locale: Locales.en,
                        },
                        {
                            name: `Nombre de Coleccion ${collection.id}`,
                            description: `Descripcion de la Collecion ${collection.id}`,
                            longDescription:
                                "Est laboris laboris ullamco excepteur officia id aliqua velit exercitation anim ut ea. Id officia magna ipsum proident culpa labore labore nulla eiusmod et enim elit enim proident. Id anim tempor cillum fugiat veniam esse. Duis et qui qui incididunt ex nulla occaecat nostrud id. Consequat id pariatur irure do sit mollit exercitation. Sit voluptate dolore velit cupidatat ea qui.",
                            collectionId: collection.id,
                            locale: Locales.es,
                        },
                    ])
                    .onConflictDoNothing();
            }),
        );
    });

    consola.success("CollectionsTranslations inserted");
}

async function InsertProducts(db: Connection) {
    const [productsCount] = await db
        .select({ count: count() })
        .from(schema.products);

    if (productsCount.count >= LENGTH_PRODUCTS)
        return await db.select().from(schema.products);

    consola.info("Inserting Products");

    return await db
        .insert(schema.products)
        .values(
            Array.from({ length: LENGTH_PRODUCTS }).map<ProductInsert>(
                (_, index) => ({
                    discount: Math.random().toFixed(2),
                    fullPrice: getRandomNumber(20000, 50000).toFixed(2),
                    sku: `SKU-${Date.now()}-${index}`,
                    quantityInInventory: getRandomNumber(20, 100),
                }),
            ),
        )
        .onConflictDoNothing()
        .returning();
}

function generateRandomSpecs(): Specs[] {
    const types = ["section", "table", "list", "chart"] as const;

    const chartColors = [
        "rgb(124, 58, 237)", // Púrpura
        "rgb(239, 68, 68)", // Rojo
        "rgb(34, 197, 94)", // Verde
        "rgb(59, 130, 246)", // Azul
        "rgb(249, 115, 22)", // Naranja
    ];

    return Array.from({ length: getRandomCount(1, 3) }).map<Specs>(() => {
        const randomType = types[Math.floor(Math.random() * types.length)];

        if (randomType === "section") {
            return {
                type: "section",
                data: {
                    [`key_${Math.random().toString(36).substring(2, 8)}`]:
                        Math.random().toFixed(2),
                    [`key_${Math.random().toString(36).substring(2, 8)}`]:
                        Math.random() > 0.5 ? "value" : "another value",
                },
                label: `section_${Math.random().toString(36).substring(2, 8)}`,
                title: "section_title",
            };
        }

        if (randomType === "table") {
            const labels = Array.from({ length: 3 }).map(
                () => `Label_${Math.random().toString(36).substring(2, 8)}`,
            );

            const rows: SpecsTableRow[] = Array.from({ length: 3 }).map(() => {
                const row: SpecsTableRow = { labelRow: undefined as never };
                labels.forEach((label) => {
                    row[label]
                        = Math.random() > 0.5
                            ? Math.random().toFixed(2)
                            : "value";
                });
                return row;
            });

            const labelRow: SpecsTableLabelRow = {
                labelRow: true,
                labels,
            };

            return {
                type: "table",
                data: [labelRow, ...rows],
                label: `table_${Math.random().toString(36).substring(2, 8)}`,
                title: "table_title",
            };
        }

        if (randomType === "list") {
            return {
                type: "list",
                data: Array.from({ length: 5 }).map(
                    () => `Item ${Math.random().toString(36).substring(2, 8)}`,
                ),
                label: `list_${Math.random().toString(36).substring(2, 8)}`,
                title: "list_title",
            };
        }

        return {
            type: "chart",
            data: {
                labels: Array.from({ length: 3 }).map(
                    () => `Label ${Math.random().toString(36).substring(2, 8)}`,
                ),
                datasets: Array.from({ length: getRandomCount(2, 4) }).map(
                    (_, index) => ({
                        label: `Dataset ${index + 1}`,
                        values: Array.from({ length: 5 }).map(() =>
                            Number.parseFloat((Math.random() * 10).toFixed(2)),
                        ),
                        color: chartColors[index % chartColors.length],
                    }),
                ),
            },
            label: `chart_${Math.random().toString(36).substring(2, 8)}`,
            title: "chart_title",
        };
    });
}

async function InsertProductsTranslations(
    db: Connection,
    products: InferSelectModel<typeof schema.products>[],
) {
    await safeAsync(() => db.delete(schema.productsTranslations));

    consola.info("Inserting ProductsTranslations");

    await db.transaction(async (tx) => {
        await Promise.all(
            products.map((product) => {
                return tx
                    .insert(schema.productsTranslations)
                    .values([
                        {
                            name: `Producto ${product.id}`,
                            description: `Descripcion ${product.id}`,
                            longDescription:
                                "Pariatur consequat dolor id eu Lorem cupidatat culpa aute non sint dolore quis reprehenderit excepteur. Amet voluptate officia eiusmod veniam quis nisi ipsum voluptate occaecat occaecat. Sint tempor mollit id dolore.",
                            productId: product.id,
                            locale: Locales.es,
                            specs: generateRandomSpecs(),
                        },
                        {
                            name: `Product ${product.id}`,
                            description: `Description ${product.id}`,
                            longDescription:
                                "Mollit ullamco esse sit eu amet aute excepteur laborum culpa. Consequat et mollit dolor irure officia anim est id et consectetur velit dolore. Nulla cupidatat laboris cupidatat eiusmod magna amet ullamco non consectetur consectetur cillum.",
                            productId: product.id,
                            locale: Locales.en,
                            specs: generateRandomSpecs(),
                        },
                    ])
                    .onConflictDoNothing();
            }),
        );
    });

    consola.success("ProductsTranslations inserted");
}

export async function InsertCategories(db: Connection) {
    const [categoriesCount] = await db
        .select({ count: count() })
        .from(schema.categories);

    if (categoriesCount.count >= LENGTH_CATEGORIES)
        return await db.select().from(schema.categories);

    consola.info("Inserting Categories");

    return await db
        .insert(schema.categories)
        .values(Array.from({ length: LENGTH_CATEGORIES }).map(() => ({})))
        .onConflictDoNothing()
        .returning();
}

export async function InsertCategoriesTranslations(
    db: Connection,
    categories: InferSelectModel<typeof schema.categories>[],
) {
    const [categoriesCount] = await db
        .select({ count: count() })
        .from(schema.categoriesTranslations);

    const expectedTranslations
        = categories.length * Object.keys(Locales).length;

    if (categoriesCount.count >= expectedTranslations) {
        consola.info("CategoriesTranslations already exists. Skipping");
        return;
    }

    consola.info("Inserting CategoriesTranslations");

    await db.transaction(async (tx) => {
        await Promise.all(
            categories.map((category) => {
                return tx
                    .insert(schema.categoriesTranslations)
                    .values([
                        {
                            name: `Categoria ${category.id}`,
                            description: `Descripcion ${category.id}`,
                            categoryId: category.id,
                            locale: Locales.es,
                        },
                        {
                            name: `Category ${category.id}`,
                            description: `Description ${category.id}`,
                            categoryId: category.id,
                            locale: Locales.en,
                        },
                    ])
                    .onConflictDoNothing();
            }),
        );
    });

    consola.success("CategoriesTranslations inserted");
}

export async function seed() {
    const db = drizzle(process.env.DATABASE_URL!, { schema });

    const collections = await safeAsync(() => InsertCollections(db));

    if (collections.status !== "success") {
        consola.error("Could not insert Collections");
        return;
    }

    consola.success("Collections inserted");

    await safeAsync(() => InsertCollectionsTranslations(db, collections.data));

    const products = await safeAsync(() => InsertProducts(db));

    if (products.status !== "success") {
        consola.error("Could not insert Products");
        return;
    }

    consola.success("Products inserted");

    await safeAsync(() => InsertProductsTranslations(db, products.data));

    const categories = await safeAsync(() => InsertCategories(db));

    if (categories.status !== "success") {
        consola.error("Could not insert Categories");
        return;
    }

    consola.success("Categories inserted");

    await safeAsync(() => InsertCategoriesTranslations(db, categories.data));

    const collectionsProducts = createRandomMix({
        sourceItems: products.data,
        targetItems: collections.data,
        sourceKey: "id",
        targetKey: "id",
        options: {
            minPerSource: 0,
            maxPerSource: 5,
            minPerTarget: 10,
        },
    });

    await safeAsync(() => db.delete(schema.collectionsProducts));

    await safeAsync(() =>
        db.transaction((tx) => {
            return Promise.all(
                collectionsProducts.bySource
                    .entries()
                    .filter(([_, collectionsId]) => collectionsId.size > 0)
                    .map(([productId, collectionsId]) =>
                        tx.insert(schema.collectionsProducts).values(
                            Array.from(
                                collectionsId,
                            ).map<CollectionProductInsert>(collectionId => ({
                                productId,
                                collectionId,
                            })),
                        ),
                    ),
            )
                .then(() => consola.success("CollectionsProducts inserted"))
                .catch(error => consola.error(error));
        }),
    );

    const productsCategories = createRandomMix({
        sourceItems: products.data,
        targetItems: categories.data,
        sourceKey: "id",
        targetKey: "id",
        options: {
            minPerSource: 1,
            maxPerSource: 3,
            minPerTarget: 5,
        },
    });

    await safeAsync(() => db.delete(schema.productCategories));

    await safeAsync(() =>
        db.transaction((tx) => {
            return Promise.all(
                productsCategories.bySource
                    .entries()
                    .map(([productId, categoriesId]) =>
                        tx.insert(schema.productCategories).values(
                            Array.from(categoriesId).map<ProductCategoryInsert>(
                                categoryId => ({
                                    productId,
                                    categoryId,
                                }),
                            ),
                        ),
                    ),
            )
                .then(() => consola.success("ProductCategories inserted"))
                .catch(error => consola.error(error));
        }),
    );

    const images = await safeAsync(() => db.select().from(schema.images));

    if (images.status !== "success") {
        consola.error("Could not retrieve images");
        return;
    }

    const collectionsImages = createRandomMix({
        sourceItems: collections.data,
        targetItems: images.data,
        sourceKey: "id",
        targetKey: "id",
        options: {
            minPerSource: 1,
            maxPerSource: 5,
            minPerTarget: 5,
        },
    });

    await safeAsync(() => db.delete(schema.collectionsBanners));

    await safeAsync(() =>
        db.transaction((tx) => {
            return Promise.all(
                collectionsImages.bySource
                    .entries()
                    .filter(([_, imageIds]) => imageIds.size > 0)
                    .map(([collectionId, imageIds]) =>
                        tx.insert(schema.collectionsBanners).values(
                            Array.from(imageIds).map<CollectionBannerInsert>(
                                imageId => ({
                                    collectionId,
                                    imageId,
                                    isPrimary: false,
                                }),
                            ),
                        ),
                    ),
            )
                .then(() => consola.success("CollectionBanners inserted"))
                .catch(error => consola.error(error));
        }),
    );

    const productImages = createRandomMix({
        sourceItems: products.data,
        targetItems: images.data,
        sourceKey: "id",
        targetKey: "id",
        options: {
            minPerSource: 1,
            maxPerSource: 5,
            minPerTarget: 5,
        },
    });

    await safeAsync(() => db.delete(schema.productImages));

    await safeAsync(() =>
        db.transaction((tx) => {
            return Promise.all(
                productImages.bySource
                    .entries()
                    .filter(([_, imageIds]) => imageIds.size > 0)
                    .map(([productId, imageIds]) =>
                        tx
                            .insert(schema.productImages)
                            .values(
                                Array.from(imageIds).map<ProductImageInsert>(
                                    imageId => ({ productId, imageId }),
                                ),
                            ),
                    ),
            )
                .then(() => consola.success("ProductImages inserted"))
                .catch(error => consola.error(error));
        }),
    );

    const users = await safeAsync(() => db.select().from(schema.users));

    if (users.status !== "success") {
        consola.error("Could not retrieve users");
        return;
    }

    await safeAsync(() =>
        Promise.all([
            db.delete(schema.collectionsRatings),
            db.delete(schema.productsRatings),
        ]),
    );

    await safeAsync(() =>
        db.transaction((tx) => {
            return Promise.all([
                ...users.data.map(user =>
                    tx.insert(schema.collectionsRatings).values(
                        collections.data.map<CollectionRatingInsert>(
                            collection => ({
                                collectionId: collection.id,
                                userId: user.id,
                                value: getRandomCount(1, 5),
                            }),
                        ),
                    ),
                ),
                ...users.data.map(user =>
                    tx.insert(schema.productsRatings).values(
                        products.data.map<ProductRatingInsert>(product => ({
                            productId: product.id,
                            userId: user.id,
                            value: getRandomCount(1, 5),
                        })),
                    ),
                ),
            ]);
        }),
    );

    consola.success("Ratings inserted");
}
