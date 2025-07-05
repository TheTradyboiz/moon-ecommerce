import type { InferSelectModel } from "drizzle-orm";
import sharp from "sharp";

type Image = InferSelectModel<typeof tables.images>;
type ImagePreset = "thumbnail" | "card" | "full" | "hero" | "normal";

function packImage(
    source: Image,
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
}

export default async function (
    image: Image,
    preset: ImagePreset = "normal",
): Promise<Models.Image.Base> {
    switch (preset) {
        case "thumbnail": {
            const processedImage = await sharp(image.image)
                .resize({
                    width: 150,
                    height: 150,
                    fit: "cover",
                })
                .jpeg({ quality: 60 })
                .toBuffer();

            return packImage(image, processedImage, "jpeg");
        }

        case "card": {
            const processedImage = await sharp(image.image)
                .resize({ width: 400, height: 300, fit: "cover" })
                .jpeg({ quality: 75 })
                .toBuffer();

            return packImage(image, processedImage, "jpeg");
        }

        case "hero": {
            const processedImage = await sharp(image.image)
                .resize({ width: 1920, height: 1080, fit: "cover" })
                .webp({ quality: 90 })
                .toBuffer();

            return packImage(image, processedImage, "webp");
        }

        case "full": {
            const processedImage = await sharp(image.image)
                .resize({ width: 1200, height: 900 })
                .jpeg({ quality: 85 })
                .toBuffer();

            return packImage(image, processedImage, "jpeg");
        }

        case "normal":
        default: {
            return packImage(image, image.image, "jpeg");
        }
    }
}
