export function useGradients() {
    const gradients = [
        "from-rose-400 to-pink-600",
        "from-blue-400 to-indigo-600",
        "from-emerald-400 to-teal-600",
        "from-purple-400 to-violet-600",
        "from-amber-400 to-orange-600",
        "from-cyan-400 to-blue-600",
        "from-green-400 to-emerald-600",
        "from-red-400 to-rose-600",
        "from-indigo-400 to-purple-600",
        "from-teal-400 to-cyan-600",
        "from-orange-400 to-red-600",
        "from-pink-400 to-rose-600",
    ] as const;

    function getGradient(index: number): string {
        return gradients[index % gradients.length];
    }

    return {
        gradients,
        getGradient,
    };
}
