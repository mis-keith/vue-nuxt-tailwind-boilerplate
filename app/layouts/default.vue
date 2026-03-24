<template>
  <div class="flex min-h-screen bg-gray-50">
    <AppSidebar
      app-name="Inventory System"
      app-version="v1.0.0"
      user-name="Admin User"
      user-role="Super Admin"
    />
    <main class="ml-64 flex-1 p-6">
      <slot />
    </main>
  </div>
</template>