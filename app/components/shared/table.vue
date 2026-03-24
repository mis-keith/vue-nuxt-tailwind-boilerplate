<template>
  <div :class="['rounded-xl shadow-lg border overflow-hidden', isDarkMode ? 'bg-gray-900 border-slate-700' : 'bg-white border-gray-200']">
    <!-- Header Top -->
    <div :class="['px-6 py-4 border-b', isDarkMode ? 'border-slate-700 bg-slate-800/50' : 'border-gray-200 bg-gray-50/50']">
      <slot name="headerTop" />
    </div>

    <!-- Table -->
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead :class="['border-b transition-colors', isDarkMode ? 'bg-slate-700/50 border-slate-600' : 'bg-gray-50 border-gray-200']">
          <tr>
            <th
              v-for="header in visibleHeaders"
              :key="header.key"
              :class="[
                header.align === 'right'
                  ? 'text-right'
                  : header.align === 'center'
                  ? 'text-center'
                  : 'text-left',
                'px-6 py-4 text-xs font-semibold uppercase tracking-wider transition-colors',
                isDarkMode
                  ? 'text-slate-300 hover:bg-slate-600/50'
                  : 'text-gray-700 hover:bg-gray-100',
                { 'cursor-pointer': header.sortable }
              ]"
              @click="header.sortable ? sortBy(header.key) : null"
            >
              <div
                :class="[
                  'flex items-center w-full gap-2',
                  header.align === 'right'
                    ? 'justify-end'
                    : header.align === 'center'
                    ? 'justify-center'
                    : 'justify-start'
                ]"
              >
                {{ header.label }}
                <svg
                  v-if="header.sortable"
                  :class="['w-4 h-4 transition-colors', isDarkMode ? 'text-slate-400' : 'text-gray-400']"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                  ></path>
                </svg>
              </div>
            </th>
          </tr>
        </thead>

        <tbody :class="['divide-y transition-colors', isDarkMode ? 'divide-slate-700 bg-slate-800' : 'divide-gray-200 bg-white']">
          <slot
            name="body"
            :items="items"
            :headers="visibleHeaders"
            :visibleColumns="visibleColumns"
          />
        </tbody>
      </table>

      <!-- Empty State -->
      <div v-if="!items.length" :class="['py-12 text-center', isDarkMode ? 'bg-slate-800' : 'bg-white']">
        <lord-icon
          src="https://cdn.lordicon.com/jqqjtvlf.json"
          trigger="loop"
          :colors="isDarkMode 
                    ? 'primary:#94a3b8,secondary:#64748b' 
                    : 'primary:#6b7280,secondary:#9ca3af'"
          style="width:60px;height:60px"
          class="mx-auto"
        ></lord-icon>
        <h3 :class="['mt-2 text-sm font-semibold', isDarkMode ? 'text-slate-200' : 'text-gray-900']">No results.</h3>
        <p :class="['mt-1 text-sm', isDarkMode ? 'text-slate-400' : 'text-gray-500']">
          Try adjusting your search or filter to find what you're looking for.
        </p>
      </div>
    </div>

    <TableFooter
      :currentPage="currentPage"
      :totalPages="totalPages"
      :rowsPerPage="rowsPerPage"
      @update:currentPage="emit('update:currentPage', $event)"
      @update:rowsPerPage="emit('update:rowsPerPage', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from "vue";
import TableFooter from "./table-footer.vue";

const { isDarkMode } = useDarkMode()
const emit = defineEmits(["columnVisibilityChanged", "update:currentPage", "update:rowsPerPage"]);

const props = defineProps({
  headers: { type: Array, default: () => [] },
  items: { type: Array, default: () => [] },
  visibleColumns: { type: Array, default: () => [] },
  currentPage: { type: Number, default: 1 },
  totalPages: { type: Number, default: 1 },
  rowsPerPage: { type: Number, default: 10 },
});

const visibleHeaders = computed(() =>
  props.headers.filter((header) => props.visibleColumns.includes(header.key))
);

const sortField = computed(() => "createdAt");
const sortOrder = computed(() => "desc");

const sortBy = (key: string) => {
  // Sort functionality can be implemented here
};
</script>