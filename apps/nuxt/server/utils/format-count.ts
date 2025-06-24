export default function (value: number, format: "exact" | "round") {
    {
        if (format === "exact") return value;

        const formatters = [
            {
                threshold: 1_000_000,
                format: (n: number) =>
                    `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M+`,
            },
            {
                threshold: 100_000,
                format: (n: number) => `${Math.floor(n / 1_000)}k+`,
            },
            {
                threshold: 10_000,
                format: (n: number) => `${Math.floor(n / 1_000)}k+`,
            },
            {
                threshold: 1_000,
                format: (n: number) => {
                    const rounded = n / 1_000;
                    return rounded >= 10
                        ? `${Math.floor(rounded)}k+`
                        : `${rounded.toFixed(1)}k+`;
                },
            },
            {
                threshold: 500,
                format: (n: number) => `${Math.floor(n / 100) * 100}+`,
            },
            {
                threshold: 100,
                format: (n: number) => `${Math.floor(n / 50) * 50}+`,
            },
            {
                threshold: 50,
                format: (n: number) => `${Math.floor(n / 25) * 25}+`,
            },
            {
                threshold: 20,
                format: (n: number) => `${Math.floor(n / 10) * 10}+`,
            },
            {
                threshold: 10,
                format: (n: number) => `${Math.floor(n / 5) * 5}+`,
            },
        ];

        for (const { threshold, format: formatter } of formatters) {
            if (value >= threshold) {
                return formatter(value);
            }
        }

        return value;
    }
}
