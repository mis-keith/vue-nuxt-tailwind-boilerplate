<template>
  <div class="p-6">
    <h1 class="text-2xl font-bold mb-4">Products</h1>

    <!-- Loading -->
    <div v-if="isLoading" class="text-gray-500">Loading...</div>

    <!-- Table -->
    <table v-else class="w-full border text-sm">
      <thead class="bg-gray-100">
        <tr>
          <th class="px-4 py-2 text-left">Name</th>
          <th class="px-4 py-2 text-left">Barcode</th>
          <th class="px-4 py-2 text-left">Price</th>
          <th class="px-4 py-2 text-left">Stock</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in products" :key="product._id" class="border-t">
          <td class="px-4 py-2">{{ product.name }}</td>
          <td class="px-4 py-2">{{ product.barcode }}</td>
          <td class="px-4 py-2">{{ product.price }}</td>
          <td class="px-4 py-2">{{ product.stock }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup lang="ts">

const { getAllProducts } = useProduct()
const products = ref<any[]>([])
const isLoading = ref(false)

const fetchProducts = async () => {
  isLoading.value = true
  try {
    const response = await getAllProducts()
    products.value = response.items || []
  } catch (err) {
    console.error(err)
  } finally {
    isLoading.value = false
  }
}

fetchProducts()
</script>
