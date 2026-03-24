<template>
  <div v-if="isVisible" :class="['fixed inset-0 flex items-center justify-center z-[10000]', isDarkMode ? 'bg-black/70' : 'bg-black/50']">
    <div class="relative">
      <!-- Main card -->
      <div :class="['relative backdrop-blur-xl rounded-3xl p-10 flex flex-col items-center gap-6 shadow-2xl border',
        isDarkMode
          ? 'bg-slate-900/95 border-emerald-500/30'
          : 'bg-white/95 border-emerald-200/30']">
        <!-- Loader animation -->
        <div class="relative w-20 h-20">
          <!-- Outer ring - gradient based on mode -->
          <div :class="['absolute inset-0 rounded-full border-2 border-transparent animate-spin',
            isDarkMode
              ? 'border-t-emerald-500 border-r-green-400'
              : 'border-t-emerald-500 border-r-teal-400']" style="animation: spin 3s linear infinite;"></div>
          
          <!-- Middle ring - gradient based on mode -->
          <div :class="['absolute inset-2 rounded-full border-2 border-transparent animate-spin',
            isDarkMode
              ? 'border-b-green-600 border-l-emerald-500'
              : 'border-b-green-600 border-l-emerald-500']" style="animation: spin 2s linear infinite reverse;"></div>
          
          <!-- Inner gradient circle -->
          <div :class="['absolute inset-4 rounded-full opacity-10 animate-pulse',
            isDarkMode
              ? 'bg-gradient-to-br from-emerald-400 to-green-500'
              : 'bg-gradient-to-br from-emerald-400 to-teal-500']"></div>
          
          <!-- Center dot -->
          <div class="absolute inset-0 flex items-center justify-center">
            <div :class="['w-1.5 h-1.5 rounded-full opacity-60',
              isDarkMode
                ? 'bg-gradient-to-br from-emerald-500 to-green-600'
                : 'bg-gradient-to-br from-emerald-500 to-teal-600']"></div>
          </div>
        </div>
        
        <!-- Text -->
        <div class="text-center">
          <p :class="['font-semibold text-sm tracking-wide',
            isDarkMode
              ? 'text-slate-200'
              : 'text-slate-800']">{{ message }}</p>
          <div class="flex gap-1 mt-3 justify-center">
            <div :class="['w-1.5 h-1.5 rounded-full animate-bounce',
              isDarkMode
                ? 'bg-emerald-500'
                : 'bg-emerald-500']" style="animation-delay: 0s;"></div>
            <div :class="['w-1.5 h-1.5 rounded-full animate-bounce',
              isDarkMode
                ? 'bg-green-500'
                : 'bg-teal-500']" style="animation-delay: 0.2s;"></div>
            <div :class="['w-1.5 h-1.5 rounded-full animate-bounce',
              isDarkMode
                ? 'bg-green-600'
                : 'bg-green-600']" style="animation-delay: 0.4s;"></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  visible?: boolean
  message?: string
}>();

const { isDarkMode } = useDarkMode();
const isVisible = computed(() => props.visible ?? false);
</script>

<style scoped>
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Smooth animations */
.animate-spin {
  animation: spin 2s linear infinite;
}
</style>