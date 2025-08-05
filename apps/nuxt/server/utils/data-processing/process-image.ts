import path from "path";
import sharp from "sharp";
import { readFile } from "fs/promises";

async function processImage(
    image: Models.Image.Select,
    preset: Models.Image.Preset = "normal",
): Promise<Models.Image.Base> {
    const imagePath = await Images.Storage.get(image.path);

    if (!imagePath) {
        const placeholderPath = path.resolve(
            process.cwd(),
            "public",
            "placeholder.svg",
        );

        const buffer = await readFile(placeholderPath);

        const processedImage = await sharp(buffer).jpeg().toBuffer();

        return Images.packImage(image, processedImage, "png");
    }

    switch (preset) {
        case "thumbnail": {
            const processedImage = await sharp(imagePath)
                .resize({
                    width: 150,
                    height: 150,
                    fit: "cover",
                })
                .jpeg({ quality: 60 })
                .toBuffer();

            return Images.packImage(image, processedImage, "jpeg");
        }

        case "card": {
            const processedImage = await sharp(imagePath)
                .resize({ width: 400, height: 300, fit: "cover" })
                .jpeg({ quality: 75 })
                .toBuffer();

            return Images.packImage(image, processedImage, "jpeg");
        }

        case "hero": {
            const processedImage = await sharp(imagePath)
                .resize({ width: 1920, height: 1080, fit: "cover" })
                .webp({ quality: 90 })
                .toBuffer();

            return Images.packImage(image, processedImage, "webp");
        }

        case "full": {
            const processedImage = await sharp(imagePath)
                .resize({ width: 1200, height: 900 })
                .jpeg({ quality: 85 })
                .toBuffer();

            return Images.packImage(image, processedImage, "jpeg");
        }

        case "normal":
        default: {
            return Images.packImage(
                image,
                await sharp(imagePath).toBuffer(),
                "jpeg",
            );
        }
    }
}

export default defineCachedFunction(processImage, {
    base: "images",
    maxAge: 300,
    staleMaxAge: 86400,
    swr: true,
    getKey: (image, preset) =>
        CACHE_KEYS.GET_IMAGE_ID(image.id.toString(), preset || "normal"),
});
