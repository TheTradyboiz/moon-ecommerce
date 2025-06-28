export default function <T extends object, K extends keyof T>(
    source: T,
    key: K,
) {
    const { [key]: _, ...rest } = source;
    return rest;
}
