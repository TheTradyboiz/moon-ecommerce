import antfu from "@antfu/eslint-config";
import withNuxt from "./.nuxt/eslint.config.mjs";

export default withNuxt(
    antfu({
        type: "app",
        typescript: true,
        vue: true,
        stylistic: {
            indent: 4,
            quotes: "double",
            semi: true,
        },
    }),
);
