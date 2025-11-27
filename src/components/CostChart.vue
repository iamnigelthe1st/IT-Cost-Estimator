<script setup lang="ts">
import { computed } from "vue";
import { Pie } from "vue-chartjs";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  type ChartData,
  type ChartOptions,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface ChartDataItem {
  label: string;
  value: number;
}

const props = defineProps<{
  data: ChartDataItem[];
}>();

const chartData = computed<ChartData<"pie">>(() => ({
  labels: props.data.map((item) => item.label),
  datasets: [
    {
      data: props.data.map((item) => item.value),
      backgroundColor: [
        "#4F46E5", // Indigo
        "#7C3AED", // Purple
        "#EC4899", // Pink
        "#F59E0B", // Amber
        "#10B981", // Green
      ],
      borderWidth: 2,
      borderColor: "#ffffff",
    },
  ],
}));

const chartOptions = computed<ChartOptions<"pie">>(() => ({
  responsive: true,
  maintainAspectRatio: true,
  plugins: {
    legend: {
      position: "bottom",
      labels: {
        padding: 15,
        font: {
          size: 12,
        },
      },
    },
    tooltip: {
      callbacks: {
        label: (context) => {
          const label = context.label || "";
          const value = context.parsed || 0;
          return `${label}: $${value.toLocaleString()}`;
        },
      },
    },
  },
}));
</script>

<template>
  <div class="w-full max-w-md mx-auto">
    <Pie :data="chartData" :options="chartOptions" />
  </div>
</template>
