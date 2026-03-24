<template>
  <aside class="fixed top-0 left-0 h-screen w-64 bg-[#1a1a2e] flex flex-col z-50">
    
    <!-- Logo / Branding -->
    <div class="flex items-center gap-3 px-4 py-5 border-b border-white/10">
      <div class="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center flex-shrink-0">
        <img v-if="logo" :src="logo" class="w-6 h-6 object-contain" />
        <span v-else class="text-white font-bold text-sm">{{ appInitial }}</span>
      </div>
      <div>
        <p class="text-white font-semibold text-sm leading-tight">{{ appName }}</p>
        <p class="text-gray-400 text-xs">{{ appVersion }}</p>
      </div>
    </div>

    <!-- Navigation -->
    <nav class="flex-1 px-2 py-4 overflow-y-auto">
      <p class="text-gray-500 text-xs uppercase tracking-widest px-2 mb-2">Menu</p>
      <ul class="space-y-1">
        <li v-for="item in navItems" :key="item.to">
          <NuxtLink
            :to="item.to"
            class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors"
            :class="isActive(item.to)
              ? 'bg-indigo-600 text-white font-medium'
              : 'text-gray-300 hover:bg-white/10 hover:text-white'"
          >
            <component :is="item.icon" class="w-4 h-4 flex-shrink-0" />
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>

    <!-- User -->
    <div class="px-4 py-4 border-t border-white/10">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white text-xs font-medium">
          {{ userInitial }}
        </div>
        <div>
          <p class="text-gray-200 text-sm font-medium">{{ userName }}</p>
          <p class="text-gray-500 text-xs">{{ userRole }}</p>
        </div>
      </div>
    </div>

  </aside>
</template>

<script setup lang="ts">
import { useRoute } from 'vue-router'
import {
  HomeIcon,
  CubeIcon,
  TagIcon,
  ArrowsRightLeftIcon,
  CreditCardIcon,
  ChartBarIcon
} from '@heroicons/vue/24/outline'

// ✅ Customizable props — change these per client
const props = withDefaults(defineProps<{
  appName?: string
  appVersion?: string
  logo?: string
  userName?: string
  userRole?: string
}>(), {
  appName: 'Inventory System',
  appVersion: 'v1.0.0',
  logo: '',
  userName: 'Admin User',
  userRole: 'Super Admin'
})

const appInitial = computed(() => props.appName?.charAt(0).toUpperCase() || 'I')
const userInitial = computed(() => props.userName?.charAt(0).toUpperCase() || 'A')

const route = useRoute()
const isActive = (path: string) => route.path === path || route.path.startsWith(path + '/')

const navItems = [
  { label: 'Dashboard',     to: '/',              icon: HomeIcon },
  { label: 'Products',      to: '/products',      icon: CubeIcon },
  { label: 'Categories',    to: '/categories',    icon: TagIcon },
  { label: 'Stock In/Out',  to: '/stock',         icon: ArrowsRightLeftIcon },
  { label: 'Transactions',  to: '/transactions',  icon: CreditCardIcon },
  { label: 'Reports',       to: '/reports',       icon: ChartBarIcon },
]
</script>