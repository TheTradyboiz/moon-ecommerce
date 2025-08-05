import { createHash } from "crypto";
import { pipe } from "effect";

interface ImageRelationLike {
    isPrimary: boolean;
    imageId: Models.Image.Base["id"];
}

export const Images = {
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
            images.find((image) => image.isPrimary),
            (image) => {
                if (!image)
                    return this.toSorted(
                        ...images
                            .map((item) => map.get(item.imageId))
                            .filter((v) => v !== undefined),
                    )[0];

                const img = map.get(image.imageId);

                if (!img)
                    return this.toSorted(
                        ...images
                            .map((item) => map.get(item.imageId))
                            .filter((v) => v !== undefined),
                    )[0];

                return img;
            },
        );
    },

    insert(values: Models.Image.Insert | Models.Image.Insert[]) {
        if (Array.isArray(values))
            return useDrizzle()
                .insert(tables.images)
                .values(values)
                .returning();

        return useDrizzle().insert(tables.images).values(values).returning();
    },

    toMap(images: Models.Image.Select[]) {
        return new Map(images.map((image) => [image.id, image]));
    },

    toSorted(...images: Models.Image.Select[]) {
        return images.sort(
            (a, b) =>
                new Date(b.createdAt).getTime() -
                new Date(a.createdAt).getTime(),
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

            if (!exists) return;
            const buffer = await storage.getItemRaw(fileName);
            return buffer as Buffer;
        },
    },
};
