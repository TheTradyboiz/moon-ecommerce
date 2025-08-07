import type Buffer from "node:buffer";
import { createHash } from "node:crypto";
import { pipe } from "effect";

interface ImageRelationLike {
    isPrimary: boolean;
    imageId: Models.Image.Base["id"];
}

export const Images = {
    PLACEHOLDER_SVG: `<?xml version="1.0" encoding="utf-8"?>
        <svg width="800px" height="800px" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="120" height="120" fill="#EFF1F3"/>
        <path fill-rule="evenodd" clip-rule="evenodd" d="M33.2503 38.4816C33.2603 37.0472 34.4199 35.8864 35.8543 35.875H83.1463C84.5848 35.875 85.7503 37.0431 85.7503 38.4816V80.5184C85.7403 81.9528 84.5807 83.1136 83.1463 83.125H35.8543C34.4158 83.1236 33.2503 81.957 33.2503 80.5184V38.4816ZM80.5006 41.1251H38.5006V77.8751L62.8921 53.4783C63.9172 52.4536 65.5788 52.4536 66.6039 53.4783L80.5006 67.4013V41.1251ZM43.75 51.6249C43.75 54.5244 46.1005 56.8749 49 56.8749C51.8995 56.8749 54.25 54.5244 54.25 51.6249C54.25 48.7254 51.8995 46.3749 49 46.3749C46.1005 46.3749 43.75 48.7254 43.75 51.6249Z" fill="#687787"/>
        </svg>
    `,

    getById({
        id,
    }: Pick<Models.Image.Select, "id">): Promise<Models.Image.Select[]> {
        return useDrizzle()
            .select()
            .from(tables.images)
            .where(eq(tables.images.id, id))
            .limit(1);
    },

    getInArray(ids: Models.Image.Select["id"][]) {
        return useDrizzle()
            .select()
            .from(tables.images)
            .where(inArray(tables.images.id, ids));
    },

    getCount() {
        return useDrizzle().select({ count: count() }).from(tables.images);
    },

    getMainImage<T extends ImageRelationLike>(
        images: T[],
        map: Map<Models.Image.Base["id"], Models.Image.Select>,
    ) {
        return pipe(
            images.find(image => image.isPrimary),
            (image) => {
                if (!image) {
                    return this.toSorted(
                        ...images
                            .map(item => map.get(item.imageId))
                            .filter(v => v !== undefined),
                    )[0];
                }

                const img = map.get(image.imageId);

                if (!img) {
                    return this.toSorted(
                        ...images
                            .map(item => map.get(item.imageId))
                            .filter(v => v !== undefined),
                    )[0];
                }

                return img;
            },
        );
    },

    insert(values: Models.Image.Insert | Models.Image.Insert[]) {
        if (Array.isArray(values)) {
            return useDrizzle()
                .insert(tables.images)
                .values(values)
                .returning();
        }

        return useDrizzle().insert(tables.images).values(values).returning();
    },

    toMap(images: Models.Image.Select[]) {
        return new Map(images.map(image => [image.id, image]));
    },

    toSorted(...images: Models.Image.Select[]) {
        return images.sort(
            (a, b) =>
                new Date(b.createdAt).getTime()
                - new Date(a.createdAt).getTime(),
        );
    },

    packImage(
        source: Models.Image.Select,
        buffer: Buffer<ArrayBufferLike>,
        mimeType: string,
    ): Models.Image.Base {
        const base64Image = `data:image/${mimeType};base64,${buffer.toString(
            "base64",
        )}`;

        return {
            ...source,
            image: base64Image as Branded.Base64,
        };
    },
    Cache: {
        async Invalidate(id: string) {
            const variants: Models.Image.Preset[] = [
                "normal",
                "thumbnail",
                "card",
                "full",
                "hero",
            ];

            await Promise.all(
                variants.map(preset =>
                    CACHE.Invalidate(
                        "images",
                        "functions",
                        CACHE_KEYS.GET_IMAGE_ID(id, preset),
                    ),
                ),
            );
        },
    },

    Storage: {
        getStorage() {
            return useStorage("images");
        },

        generateContentHash(buffer: Buffer, hashLength: number = 16): string {
            return createHash("sha256")
                .update(buffer)
                .digest("hex")
                .slice(0, hashLength);
        },

        async post(buffer: Buffer): Promise<string> {
            const storage = this.getStorage();
            const contentHash = this.generateContentHash(buffer);
            const fileName = `${contentHash}.jpeg`;

            const exists = await storage.hasItem(fileName);
            if (!exists) {
                await storage.setItemRaw(fileName, buffer);
            }

            return fileName;
        },

        async get(fileName: string): Promise<Buffer | undefined> {
            const storage = this.getStorage();
            const exists = await storage.getItemRaw(fileName);

            if (!exists)
                return;
            const buffer = await storage.getItemRaw(fileName);
            return buffer as Buffer;
        },
    },
};
