<template>
  <div class="relative flex flex-col min-h-full">
    <div
      v-if="showDebug"
      class="fixed top-2 left-2 z-[9999] rounded px-2 py-1 text-xs font-bold text-emerald-400 bg-black/70 pointer-events-none"
    >
      {{ currentBreakpoint }}
    </div>
    <div class="flex justify-center flex-1">
      <div
        :class="[
          containerClass,
          'flex-1 w-full',
          showDebug ? 'border-2 border-dashed border-emerald-400' : '',
        ]"
      >
        <slot />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, computed } from "vue";

const width = ref(0);

const updateWidth = () => {
  width.value = window.innerWidth;
};

onMounted(() => {
  updateWidth();
  window.addEventListener("resize", updateWidth);
});

onUnmounted(() => {
  window.removeEventListener("resize", updateWidth);
});

/**
 * 当前断点
 */
const currentBreakpoint = computed<"xs" | "sm" | "md" | "lg">(() => {
  if (width.value < 640) return "xs";
  if (width.value < 768) return "sm";
  if (width.value < 1024) return "md";
  return "lg";
});

/**
 * 容器样式
 */
const containerClass = `
  mx-auto
  box-border
  w-full
  px-4 sm:px-6 md:px-8

  sm:max-w-screen-sm
  md:max-w-screen-md
  lg:max-w-screen-lg
`;

const showDebug = import.meta.dev;
</script>
