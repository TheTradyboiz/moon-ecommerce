export default function () {
    const { t, te } = useI18n();

    function safeT(key: string, fallback?: string) {
        if (te(key)) return t(key);

        return fallback || key;
    }

    return {
        safeT,
    };
}
