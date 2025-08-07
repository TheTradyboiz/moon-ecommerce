<script setup lang="ts">
    import {
        CategoryScale,
        Chart as ChartJS,
        Filler,
        Legend,
        LinearScale,
        LineElement,
        PointElement,
        Title,
        Tooltip,
    } from "chart.js";
    import { Line } from "vue-chartjs";

    const { specs } = defineProps<Props>();

    ChartJS.register(
        CategoryScale,
        LinearScale,
        PointElement,
        LineElement,
        Title,
        Tooltip,
        Legend,
        Filler,
    );

    interface Props {
        specs: Models.Product.Specs.Chart;
    }

    const chartData = computed(() => ({
        labels: specs.data.labels,
        datasets: specs.data.datasets.map((dataset) => ({
            label: dataset.label,
            data: dataset.values,
            borderColor: dataset.color || "rgb(124, 58, 237)",
            backgroundColor: addAlpha(
                dataset.color || "rgb(124, 58, 237)",
                0.1,
            ),
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            pointBackgroundColor: dataset.color || "rgb(124, 58, 237)",
            pointRadius: 4,
        })),
    }));

    function addAlpha(color: string, alpha: number): string {
        if (color.startsWith("rgb(")) {
            const [r, g, b] = color.match(/\d+/g) || [];
            return `rgba(${r}, ${g}, ${b}, ${alpha})`;
        }
        return color;
    }

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true,
                grid: {
                    color: "rgba(0, 0, 0, 0.05)",
                },
            },
            x: {
                grid: {
                    display: false,
                },
            },
        },
        plugins: {
            legend: {
                display: true,
                position: "top" as const,
            },
            tooltip: {
                mode: "index" as const,
                intersect: false,
            },
        },
        interaction: {
            mode: "nearest" as const,
            axis: "x" as const,
            intersect: false,
        },
    };
</script>

<template>
    <div class="prose max-w-none space-y-3">
        <h4 class="font-semibold text-lg text-purple-600">
            {{ specs.title }}
        </h4>

        <div class="h-[350px] md:h-[450px] w-full">
            <Line :data="chartData" :options="chartOptions" />
        </div>

        <p v-if="specs.description" class="text-gray-600 leading-relaxed mb-6">
            {{ specs.description }}
        </p>
    </div>
</template>
