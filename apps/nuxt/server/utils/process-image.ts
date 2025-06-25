import type { InferSelectModel } from "drizzle-orm";

export default function (
    image: InferSelectModel<typeof tables.images>,
): Models.Image {
    const base64Image = `data:image/jpeg;base64,${image.image.toString(
        "base64",
    )}`;

    return {
        ...image,
        image: base64Image as Branded.Base64,
    };
}
