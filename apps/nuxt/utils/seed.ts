import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import {
    count,
    type InferInsertModel,
    type InferSelectModel,
} from "drizzle-orm";
import { consola } from "consola";
import * as schema from "../server/database/index";

type ProductInsert = InferInsertModel<typeof schema.products>;

type Connection = NodePgDatabase<typeof schema> & { $client: string };
type Result<T> =
    | { status: "success"; data: T }
    | { status: "error"; error: unknown };

const Locales = {
    en: "en-US",
    es: "es-ES",
} as const;

const LENGTH_COLLECTIONS = 10;
const LENGTH_PRODUCTS = 1000;
const LENGTH_CATEGORIES = 15;

async function safeAsync<T>(operation: () => Promise<T>): Promise<Result<T>> {
    try {
        const data = await operation();
        return { status: "success", data };
    } catch (error) {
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
    const [translationsCount] = await db
        .select({ count: count() })
        .from(schema.collectionsTranslations);

    const expectedTranslations =
        collections.length * Object.keys(Locales).length;

    if (translationsCount.count >= expectedTranslations) {
        consola.info("CollectionsTranslations already exists. Skipping");
        return;
    }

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
                            collectionId: collection.id,
                            locale: Locales.en,
                        },
                        {
                            name: `Nombre de Colleccion ${collection.id}`,
                            description: `Descripcion de la Collecion ${collection.id}`,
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

async function InsertProductsTranslations(
    db: Connection,
    products: InferSelectModel<typeof schema.products>[],
) {
    const [translationsCount] = await db
        .select({ count: count() })
        .from(schema.productsTranslations);

    const expectedTranslations = products.length * Object.keys(Locales).length;

    if (translationsCount.count >= expectedTranslations) {
        consola.info("ProductTranslations already exists. Skipping");
        return;
    }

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
                            productId: product.id,
                            locale: Locales.es,
                            specs: {},
                        },
                        {
                            name: `Product ${product.id}`,
                            description: `Description ${product.id}`,
                            productId: product.id,
                            locale: Locales.en,
                            specs: {},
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

    const expectedTranslations =
        categories.length * Object.keys(Locales).length;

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

    consola.info("CategoriesTranslations inserted");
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
}
