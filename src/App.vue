<script setup lang="ts">
import { ref, onMounted } from "vue";
import CostEstimator from "./components/CostEstimator.vue";
import SavedEstimates from "./components/SavedEstimates.vue";
import ToastNotification from "./components/ToastNotification.vue";

const activeTab = ref("estimator");
const theme = ref("light");
const toastRef = ref<InstanceType<typeof ToastNotification> | null>(null);
const estimatorRef = ref<InstanceType<typeof CostEstimator> | null>(null);

const toggleTheme = () => {
  theme.value = theme.value === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", theme.value);
  localStorage.setItem("theme", theme.value);
};

const loadEstimateData = (estimate: any) => {
  activeTab.value = "estimator";
  estimatorRef.value?.loadEstimate(estimate);
};

onMounted(() => {
  const savedTheme = localStorage.getItem("theme") || "light";
  theme.value = savedTheme;
  document.documentElement.setAttribute("data-theme", savedTheme);
});
</script>

<template>
  <div class="min-h-screen bg-base-200 py-8">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center mb-8">
        <div class="flex-1 text-center">
          <h1 class="text-4xl font-bold text-primary mb-2">
            IT Project Cost Estimator
          </h1>
          <p class="text-base-content/70">
            Estimate project costs with precision
          </p>
          <p class="text-sm text-base-content/50 mt-1">
            Made by Keegan Kinyanjui
          </p>
        </div>
        <button @click="toggleTheme" class="btn btn-circle btn-ghost">
          <svg
            v-if="theme === 'light'"
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
            />
          </svg>
          <svg
            v-else
            xmlns="http://www.w3.org/2000/svg"
            class="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        </button>
      </div>

      <!-- Tabs -->
      <div class="tabs tabs-boxed justify-center mb-8">
        <a
          class="tab"
          :class="{ 'tab-active': activeTab === 'estimator' }"
          @click="activeTab = 'estimator'"
        >
          New Estimate
        </a>
        <a
          class="tab"
          :class="{ 'tab-active': activeTab === 'saved' }"
          @click="activeTab = 'saved'"
        >
          Saved Estimates
        </a>
      </div>

      <!-- Content -->
      <div v-show="activeTab === 'estimator'">
        <CostEstimator ref="estimatorRef" :toast="toastRef" />
      </div>
      <div v-show="activeTab === 'saved'">
        <SavedEstimates @load-estimate="loadEstimateData" :toast="toastRef" />
      </div>

      <!-- Toast Notifications -->
      <ToastNotification ref="toastRef" />
    </div>
  </div>
</template>

<style scoped></style>
