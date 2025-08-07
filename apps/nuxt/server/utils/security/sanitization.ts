import sanitizeHtml from "sanitize-html";

export function sanitizeString(input: string | null | undefined): string {
    if (!input)
        return "";

    const noHtml = sanitizeHtml(input, {
        allowedTags: [],
        allowedAttributes: {},
    });

    return noHtml
        .trim()
        .replace(/[^\w\s\-.,?¿!¡@]/g, "")
        .substring(0, 255);
}
