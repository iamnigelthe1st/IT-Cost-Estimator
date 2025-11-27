<script setup lang="ts">
import { ref } from "vue";

export interface Toast {
  id: number;
  message: string;
  type: "success" | "error" | "info" | "warning";
}

const toasts = ref<Toast[]>([]);

const addToast = (message: string, type: Toast["type"] = "info") => {
  const id = Date.now();
  toasts.value.push({ id, message, type });

  setTimeout(() => {
    removeToast(id);
  }, 3000);
};

const removeToast = (id: number) => {
  toasts.value = toasts.value.filter((t) => t.id !== id);
};

defineExpose({ addToast });
</script>

<template>
  <div class="toast toast-top toast-end z-50">
    <div
      v-for="toast in toasts"
      :key="toast.id"
      :class="[
        'alert',
        {
          'alert-success': toast.type === 'success',
          'alert-error': toast.type === 'error',
          'alert-info': toast.type === 'info',
          'alert-warning': toast.type === 'warning',
        },
      ]"
    >
      <span>{{ toast.message }}</span>
      <button @click="removeToast(toast.id)" class="btn btn-sm btn-ghost">
        ✕
      </button>
    </div>
  </div>
</template>
