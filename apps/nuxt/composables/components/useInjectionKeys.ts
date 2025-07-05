export default function () {
    function get<K extends Injection.Key>(key: K) {
        return inject(key) as Injection.Keys[K];
    }

    function put<K extends Injection.Key, D extends Injection.Keys[K]>(
        key: K,
        data: D,
    ) {
        provide(key as string, data);
    }

    return {
        get,
        put,
    };
}
