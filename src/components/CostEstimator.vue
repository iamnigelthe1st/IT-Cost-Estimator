<script setup lang="ts">
import { ref, computed, watch } from "vue";
import CostChart from "./CostChart.vue";
import type ToastNotification from "./ToastNotification.vue";

// Props
const props = defineProps<{
  toast: InstanceType<typeof ToastNotification> | null;
}>();

// Types
interface TeamMember {
  level: "junior" | "mid" | "senior";
  count: number;
}

interface Estimate {
  id: string;
  projectName: string;
  projectType: string;
  features: number;
  integration: number;
  uiux: number;
  security: number;
  team: TeamMember[];
  estimatedHours: number;
  timelineWeeks: number;
  costRange: { min: number; max: number };
  createdAt: string;
}

// Mock hourly rates
const HOURLY_RATES = {
  junior: { min: 30, max: 50 },
  mid: { min: 60, max: 90 },
  senior: { min: 100, max: 150 },
};

// Project complexity multipliers
const PROJECT_TYPE_MULTIPLIER = {
  "Web App": 1.0,
  "Mobile App": 1.2,
  "API Development": 0.8,
  "Database System": 0.9,
  "Integration Project": 1.1,
};

// Form state
const projectName = ref("");
const projectType = ref("Web App");
const features = ref(5);
const integration = ref(5);
const uiux = ref(5);
const security = ref(5);
const juniorCount = ref(0);
const midCount = ref(1);
const seniorCount = ref(1);

// Computed calculations
const totalComplexity = computed(() => {
  return (features.value + integration.value + uiux.value + security.value) / 4;
});

const estimatedHours = computed(() => {
  const baseHours = totalComplexity.value * 100;
  const typeMultiplier =
    PROJECT_TYPE_MULTIPLIER[
      projectType.value as keyof typeof PROJECT_TYPE_MULTIPLIER
    ];
  const totalMembers = juniorCount.value + midCount.value + seniorCount.value;

  if (totalMembers === 0) return 0;

  return Math.round(baseHours * typeMultiplier);
});

const timelineWeeks = computed(() => {
  const totalMembers = juniorCount.value + midCount.value + seniorCount.value;

  if (totalMembers === 0) return 0;

  // Assuming 40 hours per week per person
  const hoursPerWeek = totalMembers * 40;
  return Math.ceil(estimatedHours.value / hoursPerWeek);
});

const costRange = computed(() => {
  const minCost =
    (juniorCount.value * HOURLY_RATES.junior.min +
      midCount.value * HOURLY_RATES.mid.min +
      seniorCount.value * HOURLY_RATES.senior.min) *
    estimatedHours.value;

  const maxCost =
    (juniorCount.value * HOURLY_RATES.junior.max +
      midCount.value * HOURLY_RATES.mid.max +
      seniorCount.value * HOURLY_RATES.senior.max) *
    estimatedHours.value;

  return {
    min: Math.round(minCost),
    max: Math.round(maxCost),
  };
});

const teamComposition = computed(() => {
  const team: TeamMember[] = [];
  if (juniorCount.value > 0)
    team.push({ level: "junior", count: juniorCount.value });
  if (midCount.value > 0) team.push({ level: "mid", count: midCount.value });
  if (seniorCount.value > 0)
    team.push({ level: "senior", count: seniorCount.value });
  return team;
});

const totalTeamMembers = computed(() => {
  return juniorCount.value + midCount.value + seniorCount.value;
});

const averageCost = computed(() => {
  if (costRange.value.min === 0 && costRange.value.max === 0) return 0;
  return Math.round((costRange.value.min + costRange.value.max) / 2);
});

const chartData = computed(() => {
  const data = [];
  if (juniorCount.value > 0) {
    data.push({
      label: "Junior Dev",
      value: juniorCount.value * HOURLY_RATES.junior.max * estimatedHours.value,
    });
  }
  if (midCount.value > 0) {
    data.push({
      label: "Mid Dev",
      value: midCount.value * HOURLY_RATES.mid.max * estimatedHours.value,
    });
  }
  if (seniorCount.value > 0) {
    data.push({
      label: "Senior Dev",
      value: seniorCount.value * HOURLY_RATES.senior.max * estimatedHours.value,
    });
  }
  return data;
});

// Save estimate
const saveEstimate = () => {
  if (!projectName.value.trim()) {
    props.toast?.addToast("Please enter a project name", "error");
    return;
  }

  if (totalTeamMembers.value === 0) {
    props.toast?.addToast("Please add at least one team member", "error");
    return;
  }

  const estimate: Estimate = {
    id: Date.now().toString(),
    projectName: projectName.value,
    projectType: projectType.value,
    features: features.value,
    integration: integration.value,
    uiux: uiux.value,
    security: security.value,
    team: teamComposition.value,
    estimatedHours: estimatedHours.value,
    timelineWeeks: timelineWeeks.value,
    costRange: costRange.value,
    createdAt: new Date().toISOString(),
  };

  const saved = JSON.parse(localStorage.getItem("costEstimates") || "[]");
  saved.push(estimate);
  localStorage.setItem("costEstimates", JSON.stringify(saved));

  props.toast?.addToast("Estimate saved successfully!", "success");
  resetForm();
};

// Reset form
const resetForm = () => {
  projectName.value = "";
  projectType.value = "Web App";
  features.value = 5;
  integration.value = 5;
  uiux.value = 5;
  security.value = 5;
  juniorCount.value = 0;
  midCount.value = 1;
  seniorCount.value = 1;
};

// Load estimate
const loadEstimate = (estimate: Estimate) => {
  projectName.value = estimate.projectName + " (Copy)";
  projectType.value = estimate.projectType;
  features.value = estimate.features;
  integration.value = estimate.integration;
  uiux.value = estimate.uiux;
  security.value = estimate.security;

  estimate.team.forEach((member) => {
    if (member.level === "junior") juniorCount.value = member.count;
    if (member.level === "mid") midCount.value = member.count;
    if (member.level === "senior") seniorCount.value = member.count;
  });

  props.toast?.addToast("Estimate loaded successfully!", "info");
};

defineExpose({ loadEstimate });
</script>

<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
    <!-- Left Column: Input Form -->
    <div class="space-y-6">
      <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-4">Project Details</h2>

          <!-- Project Name -->
          <div class="form-control">
            <label class="label">
              <span class="label-text font-semibold">Project Name</span>
            </label>
            <input
              v-model="projectName"
              type="text"
              placeholder="Enter project name"
              class="input input-bordered w-full"
            />
          </div>

          <!-- Project Type -->
          <div class="form-control">
            <label class="label">
              <span class="label-text font-semibold">Project Type</span>
            </label>
            <select v-model="projectType" class="select select-bordered w-full">
              <option>Web App</option>
              <option>Mobile App</option>
              <option>API Development</option>
              <option>Database System</option>
              <option>Integration Project</option>
            </select>
          </div>
        </div>
      </div>

      <!-- Complexity Sliders -->
      <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-4">Complexity Factors</h2>

          <!-- Features Count -->
          <div class="form-control">
            <label class="label">
              <span class="label-text font-semibold">Features Count</span>
              <span class="label-text-alt badge badge-primary">{{
                features
              }}</span>
            </label>
            <input
              v-model.number="features"
              type="range"
              min="1"
              max="10"
              class="range range-primary"
            />
            <div class="flex justify-between text-xs px-2">
              <span>1</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>

          <!-- Integration Complexity -->
          <div class="form-control mt-4">
            <label class="label">
              <span class="label-text font-semibold"
                >Integration Complexity</span
              >
              <span class="label-text-alt badge badge-primary">{{
                integration
              }}</span>
            </label>
            <input
              v-model.number="integration"
              type="range"
              min="1"
              max="10"
              class="range range-primary"
            />
            <div class="flex justify-between text-xs px-2">
              <span>1</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>

          <!-- UI/UX Requirements -->
          <div class="form-control mt-4">
            <label class="label">
              <span class="label-text font-semibold">UI/UX Requirements</span>
              <span class="label-text-alt badge badge-primary">{{ uiux }}</span>
            </label>
            <input
              v-model.number="uiux"
              type="range"
              min="1"
              max="10"
              class="range range-primary"
            />
            <div class="flex justify-between text-xs px-2">
              <span>1</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>

          <!-- Security Requirements -->
          <div class="form-control mt-4">
            <label class="label">
              <span class="label-text font-semibold"
                >Security Requirements</span
              >
              <span class="label-text-alt badge badge-primary">{{
                security
              }}</span>
            </label>
            <input
              v-model.number="security"
              type="range"
              min="1"
              max="10"
              class="range range-primary"
            />
            <div class="flex justify-between text-xs px-2">
              <span>1</span>
              <span>5</span>
              <span>10</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Team Composition -->
      <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-4">Team Composition</h2>

          <!-- Junior Developers -->
          <div class="form-control">
            <label class="label">
              <span class="label-text font-semibold">Junior Developers</span>
              <span class="label-text-alt"
                >${{ HOURLY_RATES.junior.min }}-${{
                  HOURLY_RATES.junior.max
                }}/hr</span
              >
            </label>
            <input
              v-model.number="juniorCount"
              type="number"
              min="0"
              max="10"
              class="input input-bordered w-full"
            />
          </div>

          <!-- Mid-level Developers -->
          <div class="form-control mt-3">
            <label class="label">
              <span class="label-text font-semibold">Mid-level Developers</span>
              <span class="label-text-alt"
                >${{ HOURLY_RATES.mid.min }}-${{
                  HOURLY_RATES.mid.max
                }}/hr</span
              >
            </label>
            <input
              v-model.number="midCount"
              type="number"
              min="0"
              max="10"
              class="input input-bordered w-full"
            />
          </div>

          <!-- Senior Developers -->
          <div class="form-control mt-3">
            <label class="label">
              <span class="label-text font-semibold">Senior Developers</span>
              <span class="label-text-alt"
                >${{ HOURLY_RATES.senior.min }}-${{
                  HOURLY_RATES.senior.max
                }}/hr</span
              >
            </label>
            <input
              v-model.number="seniorCount"
              type="number"
              min="0"
              max="10"
              class="input input-bordered w-full"
            />
          </div>
        </div>
      </div>
    </div>

    <!-- Right Column: Results -->
    <div class="space-y-6">
      <div class="card bg-base-100 shadow-xl">
        <div class="card-body">
          <h2 class="card-title text-2xl mb-4">Cost Estimate</h2>

          <!-- Summary Stats -->
          <div class="stats stats-vertical shadow">
            <div class="stat">
              <div class="stat-title">Estimated Hours</div>
              <div class="stat-value text-primary">
                {{ estimatedHours.toLocaleString() }}
              </div>
              <div class="stat-desc">Total development time</div>
            </div>

            <div class="stat">
              <div class="stat-title">Timeline</div>
              <div class="stat-value text-secondary">
                {{ timelineWeeks }} weeks
              </div>
              <div class="stat-desc">
                With {{ totalTeamMembers }} team member{{
                  totalTeamMembers !== 1 ? "s" : ""
                }}
              </div>
            </div>

            <div class="stat">
              <div class="stat-title">Average Cost</div>
              <div class="stat-value text-success text-2xl">
                ${{ averageCost.toLocaleString() }}
              </div>
              <div class="stat-desc">Middle estimate</div>
            </div>

            <div class="stat">
              <div class="stat-title">Cost Range</div>
              <div class="stat-value text-accent text-2xl">
                ${{ costRange.min.toLocaleString() }} - ${{
                  costRange.max.toLocaleString()
                }}
              </div>
              <div class="stat-desc">Min - Max estimate</div>
            </div>
          </div>

          <!-- Cost Breakdown Chart -->
          <div class="mt-6" v-if="chartData.length > 0">
            <h3 class="text-lg font-semibold mb-3">Cost Breakdown</h3>
            <CostChart :data="chartData" />
          </div>

          <!-- Action Buttons -->
          <div class="card-actions justify-end mt-6">
            <button @click="resetForm" class="btn btn-ghost">Reset</button>
            <button @click="saveEstimate" class="btn btn-primary">
              Save Estimate
            </button>
          </div>
        </div>
      </div>

      <!-- Additional Info -->
      <div class="alert alert-info shadow-lg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          class="stroke-current shrink-0 w-6 h-6"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          ></path>
        </svg>
        <div>
          <h3 class="font-bold">Estimation Formula</h3>
          <div class="text-sm">
            Hours = (Avg Complexity × 100) × Project Type Multiplier<br />
            Timeline = Total Hours ÷ (Team Size × 40 hrs/week)
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
