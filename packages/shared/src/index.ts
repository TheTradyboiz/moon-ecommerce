import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const SHARED_CONFIG = {
    storage: {
        images: {
            path:
                process.env.IMAGES_STORAGE_PATH ||
                path.resolve(__dirname, "../../shared/storage/images"),
        },
    },
};
