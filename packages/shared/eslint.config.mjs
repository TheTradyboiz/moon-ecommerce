import antfu from "@antfu/eslint-config";

export default antfu({
    type: "lib",
    typescript: true,
    stylistic: {
        indent: 4,
        quotes: "double",
        semi: true,
    },
});
