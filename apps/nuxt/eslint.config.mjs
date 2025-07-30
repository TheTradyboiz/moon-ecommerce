import withNuxt from "./.nuxt/eslint.config.mjs";
import importPlugin from "eslint-plugin-import";

export default withNuxt({
    plugins: {
        importPlugin,
    },
    rules: {
        "importPlugin/no-unresolved": "error",
        "importPlugin/named": "error",
        "importPlugin/namespace": "error",
        "importPlugin/no-namespace": "error",
        "importPlugin/no-self-import": "error",
        "importPlugin/no-import-module-exports": "error",
        "importPlugin/enforce-node-protocol-usage": "error",
        "importPlugin/no-duplicates": "error",
        "importPlugin/first": "error",
        "importPlugin/order": "error",
        "importPlugin/newline-after-import": "warn",
    },
});
