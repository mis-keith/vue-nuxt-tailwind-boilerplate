<template>
  <div class="flex items-center gap-3 mb-4">
    <button 
      :class="[
        'inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
        activeFilter === 'advanced'
          ? isDarkMode
            ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 focus:ring-offset-slate-900'
            : 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 focus:ring-offset-white'
          : isDarkMode
            ? 'bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600 focus:ring-emerald-500 focus:ring-offset-slate-900'
            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 focus:ring-emerald-500 focus:ring-offset-white'
      ]"
      @click="handleAdvancedClick"
    >
      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path>
      </svg>
      Advanced filters
    </button>

    <button 
      :class="[
        'inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2',
        activeFilter === 'command'
          ? isDarkMode
            ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 focus:ring-offset-slate-900'
            : 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700 focus:ring-emerald-500 focus:ring-offset-white'
          : isDarkMode
            ? 'bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600 focus:ring-emerald-500 focus:ring-offset-slate-900'
            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 focus:ring-emerald-500 focus:ring-offset-white'
      ]"
      @click="handleCommandClick"
    >
      <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
      </svg>
      Command filters 
    </button>
  </div>
</template>

<script setup>
const { isDarkMode } = useDarkMode()

const props = defineProps({
  activeFilter: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['onChangeFilter'])

const handleAdvancedClick = () => {
  const newValue = props.activeFilter === 'advanced' ? null : 'advanced'
  emit('onChangeFilter', { type: newValue })
}

const handleCommandClick = () => {
  const newValue = props.activeFilter === 'command' ? null : 'command'
  emit('onChangeFilter', { type: newValue })
}
</script>