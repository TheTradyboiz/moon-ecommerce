export default function (
    values: number[],
    decimals: number = 0,
    defaultValue: number = 0,
) {
    if (!values.length)
        return defaultValue;

    const average
        = values.reduce((acc, current) => acc + current, 0) / values.length;

    if (decimals <= 0)
        return Math.round(average);

    const factor = 10 ** decimals;
    return Math.round(average * factor) / factor;
}
