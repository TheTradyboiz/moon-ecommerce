export async function withCatch<T>(
    promise: () => Promise<T>,
): Promise<[null, T] | [Error, null]> {
    try {
        const data = await promise();
        return [null, data];
    } catch (error) {
        if (error instanceof Error) return [error, null];

        return [new Error(String(error)), null];
    }
}

export function withCatchSync<T>(cb: () => T): [null, T] | [Error, null] {
    try {
        const data = cb();
        return [null, data];
    } catch (error) {
        if (error instanceof Error) return [error, null];

        return [new Error(String(error)), null];
    }
}
