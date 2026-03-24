<template>
  <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
    <div class="flex flex-wrap items-center gap-3">
      <uiSearchArea 
        :search="search"
        @on-search="handleSearch($event)"
      />

      <div class="flex items-center gap-2">
        <!-- STATUS DROPDOWN -->
        <uiDropdown 
          v-if="headers.some(h => h.key === 'status')"
          :label="'Status'"
          :options="statusOptions"
          @on-change-items="handleStatusFilter($event)"
          :button-class="isDarkMode
            ? 'inline-flex items-center px-3 py-2 text-sm font-medium text-slate-300 bg-slate-700 border border-slate-600 rounded-lg hover:bg-slate-600 focus:outline-none transition-colors'
            : 'inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none transition-colors'"
        />

        <!-- CREATED AT DROPDOWN -->
        <div class="relative dropdown-container">
          <button 
            @click="toggleDropdown('createdAt')"
            :class="['inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors',
              isDarkMode
                ? 'text-slate-300 bg-slate-700 border-slate-600 hover:bg-slate-600'
                : 'text-gray-700 bg-white border-gray-300 hover:bg-gray-50']"
          >
            <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
            </svg>
            Created At
            
            <!-- Selected Month Tags -->
            <div v-if="selectedMonths.length > 0" class="flex items-center gap-1 ml-2">
              <template v-if="selectedMonths.length <= 2">
                <span
                  v-for="monthKey in selectedMonths"
                  :key="monthKey"
                  :class="['inline-flex items-center px-2 py-1 text-xs font-medium rounded-lg',
                    isDarkMode
                      ? 'text-slate-100 bg-emerald-700'
                      : 'text-white bg-emerald-600']"
                >
                  {{ getMonthLabel(monthKey) }}
                </span>
              </template>

              <span
                v-else
                :class="['inline-flex items-center px-2 py-1 text-xs font-medium rounded-lg',
                  isDarkMode
                    ? 'text-slate-100 bg-emerald-700'
                    : 'text-white bg-emerald-600']"
              >
                {{ selectedMonths.length }} selected
              </span>
            </div>

            <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>

          <!-- DROPDOWN CONTENT -->
          <div
            v-if="activeDropdown === 'createdAt'"
            :class="['absolute top-full left-0 mt-1 w-72 rounded-lg shadow-xl z-10 border',
              isDarkMode
                ? 'bg-slate-800 border-slate-700'
                : 'bg-white border-gray-300']"
          >
            <div class="p-4">
              <!-- Month/Year Navigation -->
              <div :class="['flex items-center justify-between mb-4 p-3 rounded-lg',
                isDarkMode ? 'bg-slate-700' : 'bg-gray-100']">
                <button
                  @click="previousMonth"
                  :class="['p-2 rounded-lg transition-colors',
                    isDarkMode
                      ? 'text-slate-300 hover:bg-slate-600'
                      : 'text-gray-700 hover:bg-gray-200']"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                  </svg>
                </button>

                <div class="flex items-center gap-2">
                  <select
                    v-model="selectedMonth"
                    :class="['text-sm border rounded-lg px-2 py-1 transition-colors',
                      isDarkMode
                        ? 'bg-slate-700 border-slate-600 text-slate-200 focus:border-emerald-500'
                        : 'border-gray-300 text-gray-900 focus:border-emerald-500']"
                  >
                    <option
                      v-for="(month, index) in months"
                      :key="index"
                      :value="index"
                    >
                      {{ month }}
                    </option>
                  </select>

                  <select
                    v-model="selectedYear"
                    :class="['text-sm border rounded-lg px-2 py-1 transition-colors',
                      isDarkMode
                        ? 'bg-slate-700 border-slate-600 text-slate-200 focus:border-emerald-500'
                        : 'border-gray-300 text-gray-900 focus:border-emerald-500']"
                  >
                    <option
                      v-for="year in availableYears"
                      :key="year"
                      :value="year"
                    >
                      {{ year }}
                    </option>
                  </select>
                </div>

                <button
                  @click="nextMonth"
                  :class="['p-2 rounded-lg transition-colors',
                    isDarkMode
                      ? 'text-slate-300 hover:bg-slate-600'
                      : 'text-gray-700 hover:bg-gray-200']"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </button>
              </div>

              <!-- Month Selection -->
              <div :class="['space-y-2 p-4 rounded-lg',
                isDarkMode ? 'bg-slate-700/50' : 'bg-gray-50']">
                <div :class="['text-sm font-semibold mb-3 text-center',
                  isDarkMode ? 'text-slate-200' : 'text-gray-700']">
                  Select months to filter by:
                </div>
                
                <button
                  @click="selectCurrentMonth"
                  :class="[
                    'w-full px-3 py-2 text-sm rounded-lg border transition-colors font-medium',
                    isCurrentMonthSelected
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : isDarkMode
                        ? 'bg-slate-600 text-slate-200 border-slate-600 hover:bg-slate-500 hover:border-slate-500'
                        : 'bg-white text-gray-700 border-gray-300 hover:bg-emerald-50 hover:border-emerald-300'
                  ]"
                >
                  {{ months[selectedMonth] }} {{ selectedYear }}
                  <span v-if="isCurrentMonthSelected" class="ml-2">✓</span>
                </button>

                <div :class="['flex justify-between items-center pt-3 border-t',
                  isDarkMode ? 'border-slate-600' : 'border-gray-200']">
                  <button
                    class="text-sm rounded-lg px-2 py-1 transition-colors"
                    :class="isDarkMode
                      ? 'text-slate-300 hover:text-slate-100 hover:bg-slate-600'
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'"
                    @click="clearAllMonths"
                  >
                    Clear all
                  </button>
                  <span :class="['text-xs', isDarkMode ? 'text-slate-400' : 'text-gray-500']">
                    {{ selectedMonths.length }} month{{ selectedMonths.length !== 1 ? 's' : '' }} selected
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right side: Sort and View controls -->
    <div class="flex items-center gap-3">
      <!-- Sort Dropdown -->
      <div class="relative dropdown-container">
        <button 
          @click="toggleDropdown('sort')"
          :class="['inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors',
            isDarkMode
              ? 'text-slate-300 bg-slate-700 border-slate-600 hover:bg-slate-600'
              : 'text-gray-700 bg-white border-gray-300 hover:bg-gray-50']"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12"></path>
          </svg>
          Sort
          <span :class="['ml-1 px-2 py-1 text-xs rounded-lg font-semibold',
            isDarkMode
              ? 'bg-slate-600 text-slate-200'
              : 'bg-gray-100 text-gray-700']">1</span>
          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>
      </div>

      <!-- View Dropdown -->
      <div class="relative dropdown-container">
        <button 
          @click="toggleDropdown('view')"
          :class="['inline-flex items-center px-3 py-2 text-sm font-medium rounded-lg border transition-colors',
            isDarkMode
              ? 'text-slate-300 bg-slate-700 border-slate-600 hover:bg-slate-600'
              : 'text-gray-700 bg-white border-gray-300 hover:bg-gray-50']"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z">
            </path>
          </svg>
          View
          <svg class="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>

        <!-- View Dropdown Content -->
        <div 
          v-if="activeDropdown === 'view'" 
          :class="['absolute top-full right-0 mt-1 w-56 rounded-lg shadow-xl z-10 border',
            isDarkMode
              ? 'bg-slate-800 border-slate-700'
              : 'bg-white border-gray-300']"
        >
          <div class="py-2">
            <!-- Search Input -->
            <div :class="['px-3 py-2 border-b', isDarkMode ? 'border-slate-700' : 'border-gray-200']">
              <div class="relative">
                <input 
                  v-model="columnSearch"
                  type="text" 
                  placeholder="Search columns..."
                  :class="['w-full pl-8 pr-3 py-2 text-sm border rounded-lg transition-colors',
                    isDarkMode
                      ? 'bg-slate-700 border-slate-600 text-slate-200 placeholder-slate-400 focus:border-emerald-500'
                      : 'border-gray-300 text-gray-900 placeholder-gray-500 focus:border-emerald-500']"
                >
                <svg 
                  class="absolute left-2 top-1/2 transform -translate-y-1/2 w-4 h-4"
                  :class="isDarkMode ? 'text-slate-400' : 'text-gray-400'"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z">
                  </path>
                </svg>
              </div>
            </div>
            
            <!-- Column Options -->
            <div class="max-h-48 overflow-y-auto">
              <label 
                v-for="column in filteredColumnOptions" 
                :key="column.key"
                :class="['flex items-center justify-between px-3 py-2 cursor-pointer transition-colors',
                  isDarkMode
                    ? 'hover:bg-slate-700'
                    : 'hover:bg-gray-50']"
              >
                <div class="flex items-center">
                  <input 
                    type="checkbox" 
                    :checked="visibleColumns.includes(column.key)"
                    @change="toggleColumnVisibility(column.key)"
                    :class="['mr-3 rounded border transition-colors',
                      isDarkMode
                        ? 'bg-slate-700 border-slate-600 accent-emerald-500'
                        : 'border-gray-300 accent-emerald-500']"
                  >
                  <span :class="['text-sm', isDarkMode ? 'text-slate-200' : 'text-gray-700']">
                    {{ column.label }}
                  </span>
                </div>
                <svg 
                  class="w-4 h-4"
                  :class="isDarkMode ? 'text-slate-500' : 'text-gray-400'"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z">
                  </path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" 
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7
                      -1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z">
                  </path>
                </svg>
              </label>
            </div>
            
            <!-- Reset Button -->
            <div :class="['px-3 py-2 border-t', isDarkMode ? 'border-slate-700' : 'border-gray-200']">
              <button
                @click="resetColumnVisibility"
                :class="['text-sm underline transition-colors',
                  isDarkMode
                    ? 'text-slate-300 hover:text-slate-100'
                    : 'text-gray-500 hover:text-gray-700']"
              >
                Show all columns
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'

const { isDarkMode } = useDarkMode()

const emit = defineEmits(['onSearch', 'onStatusFilter', 'onDateFilter', 'onColumnVisibilityChange', 'on-filter-change'])

const props = defineProps({
  headers: {
    type: Array,
    default: () => []
  },
})

// Reactive state
const search = ref("")
const activeDropdown = ref(null)
const statusSearch = ref('')
const columnSearch = ref('')
const selectedStatuses = ref([])

// Column visibility state
const visibleColumns = ref(['controlNumber', 'payrollGroup', 'department', 'status', 'month', 'quincena', 'amount'])

// Calendar state
const selectedMonth = ref(7)
const selectedYear = ref(2025)
const selectedMonths = ref([])

// Status options
const statusOptions = ref([
  { value: "Approved", label: "Approved" },
  { value: "Declined", label: "Declined" },
  { value: "Returned", label: "Returned" },
  { value: "Signed", label: "Signed" },
  { value: "Cancelled", label: "Cancelled" },
  { value: "Pending", label: "Pending" }
])

// Calendar data
const months = ref([
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
])

// Column options
const columnOptions = ref([])

const availableYears = computed(() => {
  const currentYear = new Date().getFullYear()
  const years = []
  for (let year = currentYear - 2; year <= currentYear + 1; year++) {
    years.push(year)
  }
  return years
})

const isCurrentMonthSelected = computed(() => {
  const currentKey = `${selectedYear.value}-${selectedMonth.value}`
  return selectedMonths.value.includes(currentKey)
})

const filteredStatusOptions = computed(() => {
  if (!statusSearch.value) {
    return statusOptions.value
  }
  return statusOptions.value.filter(status => 
    status.label.toLowerCase().includes(statusSearch.value.toLowerCase())
  )
})

const filteredColumnOptions = computed(() => {
  if (!columnSearch.value) {
    return props.headers
  }
  return props.headers.filter(column => 
    column.label.toLowerCase().includes(columnSearch.value.toLowerCase())
  )
})

const handleStatusFilter = (values) => {
  selectedStatuses.value = values
  emit("on-filter-change", { type: "status", value: values })
}

const handleClickOutside = (event) => {
  const dropdownElements = document.querySelectorAll('.dropdown-container')
  let clickedInside = false
  
  dropdownElements.forEach(element => {
    if (element.contains(event.target)) {
      clickedInside = true
    }
  })
  
  if (!clickedInside) {
    activeDropdown.value = null
  }
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

const handleSearch = (data) => {
  emit('onSearch', { query: data })
}

const toggleDropdown = (dropdown) => {
  activeDropdown.value = activeDropdown.value === dropdown ? null : dropdown
}

const toggleStatus = (statusValue) => {
  const index = selectedStatuses.value.indexOf(statusValue)
  if (index > -1) {
    selectedStatuses.value.splice(index, 1)
  } else {
    selectedStatuses.value.push(statusValue)
  }
  
  emit('onStatusFilter', { statuses: selectedStatuses.value })
}

const previousMonth = () => {
  if (selectedMonth.value === 0) {
    selectedMonth.value = 11
    selectedYear.value--
  } else {
    selectedMonth.value--
  }
}

const nextMonth = () => {
  if (selectedMonth.value === 11) {
    selectedMonth.value = 0
    selectedYear.value++
  } else {
    selectedMonth.value++
  }
}

const selectCurrentMonth = () => {
  const monthKey = `${selectedYear.value}-${selectedMonth.value}`
  const index = selectedMonths.value.indexOf(monthKey)
  
  if (index > -1) {
    selectedMonths.value.splice(index, 1)
  } else {
    selectedMonths.value.push(monthKey)
  }
  
  emit('onDateFilter', { months: selectedMonths.value })
}

const clearAllMonths = () => {
  selectedMonths.value = []
  emit('onDateFilter', { months: selectedMonths.value })
}

const clearAllStatuses = () => {
  selectedStatuses.value = []
  emit('onStatusFilter', { statuses: selectedStatuses.value })
}

const toggleColumnVisibility = (columnKey) => {
  const index = visibleColumns.value.indexOf(columnKey)
  if (index > -1) {
    visibleColumns.value.splice(index, 1)
  } else {
    visibleColumns.value.push(columnKey)
  }
  
  emit('onColumnVisibilityChange', { visibleColumns: visibleColumns.value })
}

const resetColumnVisibility = () => {
  visibleColumns.value = ['controlNumber', 'payrollGroup', 'department', 'status', 'month', 'quincena', 'amount']
  emit('onColumnVisibilityChange', { visibleColumns: visibleColumns.value })
}

const getMonthLabel = (monthKey) => {
  if (monthKey === 'last-3-months') return '3M'
  if (monthKey === 'last-6-months') return '6M'
  
  const [year, month] = monthKey.split('-')
  const monthIndex = parseInt(month)
  if (monthIndex >= 0 && monthIndex < 12) {
    return `${months.value[monthIndex]} ${year}`
  }
  
  return monthKey
}

const getStatusIndicatorClass = (status) => {
  switch (status) {
    case 'Approved':
      return 'bg-emerald-500'
    case 'Declined':
      return 'bg-red-500'
    case 'Returned':
      return 'bg-amber-500'
    case 'Signed':
      return 'bg-blue-500'
    case 'Cancelled':
      return 'bg-gray-500'
    case 'Pending':
      return 'bg-orange-500'
    default:
      return 'bg-gray-400'
  }
}
</script>