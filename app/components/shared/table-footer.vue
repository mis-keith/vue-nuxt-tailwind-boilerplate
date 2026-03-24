<template>
  <!-- Table Footer with Pagination -->
  <div :class="['px-6 py-4 border-t transition-colors', isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-gray-50 border-gray-200']">
    <div class="flex items-center justify-between">
      <!-- Selection Count -->
      <div :class="['text-sm font-medium', isDarkMode ? 'text-slate-300' : 'text-gray-700']">
        {{ selectedItem.length }} of {{ paginatedItems.length }} row(s) selected.
      </div>

      <!-- Pagination Controls -->
      <div class="flex items-center space-x-4">
        <!-- Rows per page -->
        <div class="flex items-center space-x-2">
          <label :class="['text-sm font-medium', isDarkMode ? 'text-slate-300' : 'text-gray-700']">
            Rows per page
          </label>
          <select
            :value="rowsPerPage"
            @change="(e) => { 
              emit('update:rowsPerPage', Number(e.target.value)); 
              emit('update:currentPage', 1); 
            }"
            :class="[
              'border rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus:ring-2',
              isDarkMode
                ? 'bg-slate-700 border-slate-600 text-slate-200 focus:ring-emerald-500 focus:border-emerald-500'
                : 'bg-white border-gray-300 text-gray-900 focus:ring-emerald-500 focus:border-emerald-500'
            ]"
          >
            <option value="7">7</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>
        </div>

        <!-- Page info -->
        <div :class="['text-sm font-medium', isDarkMode ? 'text-slate-300' : 'text-gray-700']">
          Page {{ currentPage }} of {{ totalPages }}
        </div>

        <!-- Navigation buttons -->
        <div class="flex space-x-1">
          <button
            @click="goToPage(1)"
            :disabled="currentPage === 1"
            :class="[
              'p-2 rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-sm',
              isDarkMode
                ? 'border-slate-600 text-slate-400 hover:text-slate-200 hover:bg-slate-700 disabled:hover:bg-transparent'
                : 'border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100 disabled:hover:bg-transparent'
            ]"
            title="First page"
          >
            <!-- First Page Icon -->
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/>
            </svg>
          </button>

          <button
            @click="goToPage(currentPage - 1)"
            :disabled="currentPage === 1"
            :class="[
              'p-2 rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-sm',
              isDarkMode
                ? 'border-slate-600 text-slate-400 hover:text-slate-200 hover:bg-slate-700 disabled:hover:bg-transparent'
                : 'border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100 disabled:hover:bg-transparent'
            ]"
            title="Previous page"
          >
            <!-- Prev Page Icon -->
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>

          <button
            @click="goToPage(currentPage + 1)"
            :disabled="currentPage === totalPages"
            :class="[
              'p-2 rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-sm',
              isDarkMode
                ? 'border-slate-600 text-slate-400 hover:text-slate-200 hover:bg-slate-700 disabled:hover:bg-transparent'
                : 'border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100 disabled:hover:bg-transparent'
            ]"
            title="Next page"
          >
            <!-- Next Page Icon -->
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
            </svg>
          </button>

          <button
            @click="goToPage(totalPages)"
            :disabled="currentPage === totalPages"
            :class="[
              'p-2 rounded-lg border transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-sm',
              isDarkMode
                ? 'border-slate-600 text-slate-400 hover:text-slate-200 hover:bg-slate-700 disabled:hover:bg-transparent'
                : 'border-gray-300 text-gray-600 hover:text-gray-900 hover:bg-gray-100 disabled:hover:bg-transparent'
            ]"
            title="Last page"
          >
            <!-- Last Page Icon -->
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { isDarkMode } = useDarkMode()

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true },
  rowsPerPage: { type: Number, required: true },
  selectedItem: { type: Array, default: () => [] },
  paginatedItems: { type: Array, default: () => [] }, 
});

const emit = defineEmits([
  "update:currentPage",
  "update:rowsPerPage"
]);

const goToPage = (page: number) => {
  if (page < 1) page = 1;
  if (page > props.totalPages) page = props.totalPages;
  emit("update:currentPage", page);
};

const handleRowsPerPageChange = (event: Event) => {
  const target = event.target as HTMLSelectElement;
  emit("rows-per-page-changed", parseInt(target.value));
};
</script>