<script setup lang="ts">
import { ref, onMounted, computed } from "vue";
import type ToastNotification from "./ToastNotification.vue";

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

const emit = defineEmits<{
  loadEstimate: [estimate: Estimate];
}>();

const props = defineProps<{
  toast: InstanceType<typeof ToastNotification> | null;
}>();

const estimates = ref<Estimate[]>([]);
const selectedEstimate = ref<Estimate | null>(null);
const sortBy = ref<"date" | "name" | "cost">("date");
const sortOrder = ref<"asc" | "desc">("desc");
const searchQuery = ref("");

const filteredAndSortedEstimates = computed(() => {
  let result = [...estimates.value];

  // Filter by search query
  if (searchQuery.value) {
    result = result.filter(
      (e) =>
        e.projectName.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
        e.projectType.toLowerCase().includes(searchQuery.value.toLowerCase())
    );
  }

  // Sort
  result.sort((a, b) => {
    let comparison = 0;

    if (sortBy.value === "date") {
      comparison =
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    } else if (sortBy.value === "name") {
      comparison = a.projectName.localeCompare(b.projectName);
    } else if (sortBy.value === "cost") {
      const avgA = (a.costRange.min + a.costRange.max) / 2;
      const avgB = (b.costRange.min + b.costRange.max) / 2;
      comparison = avgA - avgB;
    }

    return sortOrder.value === "asc" ? comparison : -comparison;
  });

  return result;
});

const loadEstimates = () => {
  const saved = localStorage.getItem("costEstimates");
  if (saved) {
    estimates.value = JSON.parse(saved);
  }
};

const loadEstimate = (estimate: Estimate) => {
  emit("loadEstimate", estimate);
};

const viewEstimate = (estimate: Estimate) => {
  selectedEstimate.value = estimate;
};

const closeModal = () => {
  selectedEstimate.value = null;
};

const deleteEstimate = (id: string) => {
  if (confirm("Are you sure you want to delete this estimate?")) {
    estimates.value = estimates.value.filter((e) => e.id !== id);
    localStorage.setItem("costEstimates", JSON.stringify(estimates.value));
    if (selectedEstimate.value?.id === id) {
      selectedEstimate.value = null;
    }
    props.toast?.addToast("Estimate deleted successfully", "success");
  }
};

const exportToCSV = () => {
  if (estimates.value.length === 0) {
    props.toast?.addToast("No estimates to export", "warning");
    return;
  }

  const headers = [
    "Project Name",
    "Type",
    "Hours",
    "Timeline (weeks)",
    "Min Cost",
    "Max Cost",
    "Created",
  ];
  const rows = estimates.value.map((e) => [
    e.projectName,
    e.projectType,
    e.estimatedHours,
    e.timelineWeeks,
    e.costRange.min,
    e.costRange.max,
    new Date(e.createdAt).toLocaleDateString(),
  ]);

  const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `cost-estimates-${new Date().toISOString().split("T")[0]}.csv`;
  a.click();
  window.URL.revokeObjectURL(url);

  props.toast?.addToast("Estimates exported successfully", "success");
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const getTeamSummary = (team: TeamMember[]) => {
  return team.map((member) => `${member.count} ${member.level}`).join(", ");
};

onMounted(() => {
  loadEstimates();
});
</script>

<template>
  <div class="card bg-base-100 shadow-xl">
    <div class="card-body">
      <div class="flex justify-between items-center mb-4">
        <h2 class="card-title text-2xl">Saved Estimates</h2>
        <button
          v-if="estimates.length > 0"
          @click="exportToCSV"
          class="btn btn-sm btn-outline btn-primary"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-4 w-4 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Export CSV
        </button>
      </div>

      <!-- Search and Sort Controls -->
      <div v-if="estimates.length > 0" class="flex gap-4 mb-4">
        <div class="form-control flex-1">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Search projects..."
            class="input input-bordered input-sm w-full"
          />
        </div>
        <select v-model="sortBy" class="select select-bordered select-sm">
          <option value="date">Sort by Date</option>
          <option value="name">Sort by Name</option>
          <option value="cost">Sort by Cost</option>
        </select>
        <button
          @click="sortOrder = sortOrder === 'asc' ? 'desc' : 'asc'"
          class="btn btn-sm btn-ghost"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="h-5 w-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              v-if="sortOrder === 'asc'"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M3 4h13M3 8h9m-9 4h9m5-4v12m0 0l-4-4m4 4l4-4"
            />
          </svg>
        </button>
      </div>

      <div v-if="estimates.length === 0" class="text-center py-12">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-24 w-24 mx-auto text-base-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          />
        </svg>
        <p class="text-lg text-base-content/60 mt-4">No saved estimates yet</p>
        <p class="text-sm text-base-content/40">
          Create your first estimate to see it here
        </p>
      </div>

      <div v-else class="overflow-x-auto">
        <table class="table table-zebra">
          <thead>
            <tr>
              <th>Project Name</th>
              <th>Type</th>
              <th>Timeline</th>
              <th>Cost Range</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="estimate in filteredAndSortedEstimates"
              :key="estimate.id"
            >
              <td>
                <div class="font-bold">{{ estimate.projectName }}</div>
              </td>
              <td>
                <span class="badge badge-ghost">{{
                  estimate.projectType
                }}</span>
              </td>
              <td>
                <div class="text-sm">
                  <div>{{ estimate.estimatedHours.toLocaleString() }} hrs</div>
                  <div class="text-xs opacity-70">
                    {{ estimate.timelineWeeks }} weeks
                  </div>
                </div>
              </td>
              <td>
                <div class="font-semibold text-sm">
                  ${{ estimate.costRange.min.toLocaleString() }} - ${{
                    estimate.costRange.max.toLocaleString()
                  }}
                </div>
              </td>
              <td>
                <div class="text-xs">{{ formatDate(estimate.createdAt) }}</div>
              </td>
              <td>
                <div class="flex gap-2">
                  <button
                    @click="loadEstimate(estimate)"
                    class="btn btn-sm btn-info"
                  >
                    Load
                  </button>
                  <button
                    @click="viewEstimate(estimate)"
                    class="btn btn-sm btn-primary"
                  >
                    View
                  </button>
                  <button
                    @click="deleteEstimate(estimate.id)"
                    class="btn btn-sm btn-error"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>

  <!-- Detail Modal -->
  <dialog :class="['modal', { 'modal-open': selectedEstimate }]">
    <div class="modal-box max-w-2xl" v-if="selectedEstimate">
      <h3 class="font-bold text-2xl mb-4">
        {{ selectedEstimate.projectName }}
      </h3>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p class="text-sm font-semibold text-base-content/60">Project Type</p>
          <p class="text-lg">{{ selectedEstimate.projectType }}</p>
        </div>
        <div>
          <p class="text-sm font-semibold text-base-content/60">Created</p>
          <p class="text-lg">{{ formatDate(selectedEstimate.createdAt) }}</p>
        </div>
      </div>

      <div class="divider">Complexity Factors</div>

      <div class="grid grid-cols-2 gap-4 mb-6">
        <div>
          <p class="text-sm font-semibold text-base-content/60">
            Features Count
          </p>
          <div class="flex items-center gap-2">
            <progress
              class="progress progress-primary w-20"
              :value="selectedEstimate.features"
              max="10"
            ></progress>
            <span class="text-lg font-bold"
              >{{ selectedEstimate.features }}/10</span
            >
          </div>
        </div>
        <div>
          <p class="text-sm font-semibold text-base-content/60">
            Integration Complexity
          </p>
          <div class="flex items-center gap-2">
            <progress
              class="progress progress-primary w-20"
              :value="selectedEstimate.integration"
              max="10"
            ></progress>
            <span class="text-lg font-bold"
              >{{ selectedEstimate.integration }}/10</span
            >
          </div>
        </div>
        <div>
          <p class="text-sm font-semibold text-base-content/60">
            UI/UX Requirements
          </p>
          <div class="flex items-center gap-2">
            <progress
              class="progress progress-primary w-20"
              :value="selectedEstimate.uiux"
              max="10"
            ></progress>
            <span class="text-lg font-bold"
              >{{ selectedEstimate.uiux }}/10</span
            >
          </div>
        </div>
        <div>
          <p class="text-sm font-semibold text-base-content/60">
            Security Requirements
          </p>
          <div class="flex items-center gap-2">
            <progress
              class="progress progress-primary w-20"
              :value="selectedEstimate.security"
              max="10"
            ></progress>
            <span class="text-lg font-bold"
              >{{ selectedEstimate.security }}/10</span
            >
          </div>
        </div>
      </div>

      <div class="divider">Team Composition</div>

      <div class="mb-6">
        <p class="text-lg">{{ getTeamSummary(selectedEstimate.team) }}</p>
      </div>

      <div class="divider">Cost Estimate</div>

      <div class="stats stats-vertical lg:stats-horizontal shadow w-full">
        <div class="stat">
          <div class="stat-title">Estimated Hours</div>
          <div class="stat-value text-primary text-2xl">
            {{ selectedEstimate.estimatedHours.toLocaleString() }}
          </div>
        </div>

        <div class="stat">
          <div class="stat-title">Timeline</div>
          <div class="stat-value text-secondary text-2xl">
            {{ selectedEstimate.timelineWeeks }} weeks
          </div>
        </div>

        <div class="stat">
          <div class="stat-title">Cost Range</div>
          <div class="stat-value text-accent text-xl">
            ${{ selectedEstimate.costRange.min.toLocaleString() }} - ${{
              selectedEstimate.costRange.max.toLocaleString()
            }}
          </div>
        </div>
      </div>

      <div class="modal-action">
        <button @click="closeModal" class="btn">Close</button>
      </div>
    </div>
    <form method="dialog" class="modal-backdrop">
      <button @click="closeModal">close</button>
    </form>
  </dialog>
</template>
