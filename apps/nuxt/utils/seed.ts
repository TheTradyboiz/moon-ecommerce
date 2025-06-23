import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { count, type InferSelectModel } from "drizzle-orm";
import { consola } from "consola";
import * as schema from "../server/database/index";

type Connection = NodePgDatabase<typeof schema> & { $client: string };
type Result<T> =
    | { status: "success"; data: T }
    | { status: "error"; error: unknown };

const Locales = {
    en: "en-US",
    es: "es-ES",
} as const;

const LENGTH_COLLECTIONS = 10;

async function safeAsync<T>(operation: () => Promise<T>): Promise<Result<T>> {
    try {
        const data = await operation();
        return { status: "success", data };
    } catch (error) {
        return { status: "error", error };
    }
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

export async function seed() {
    const db = drizzle(process.env.DATABASE_URL!, { schema });

    const collections = await safeAsync(() => InsertCollections(db));

    if (collections.status !== "success") {
        consola.error("Could not insert collections");
        return;
    }

    consola.success("Collections inserted");

    await safeAsync(() => InsertCollectionsTranslations(db, collections.data));
}
