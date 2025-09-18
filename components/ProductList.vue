<template>
  <div class="p-6">
    <!-- Toolbar: Filter by Category -->
    <div class="mb-6 flex items-center space-x-4">
      <label class="text-gray-700 dark:text-gray-200">Category:</label>
      <select
        v-model="selectedCategory"
        class="border rounded px-3 py-1 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100"
      >
        <option value="">All</option>
        <option
          v-for="cat in categories"
          :key="cat"
          :value="cat"
        >
          {{ cat }}
        </option>
      </select>
    </div>

    <!-- สินค้า -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      <ProductCard
        v-for="product in paginatedProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <!-- Pagination -->
    <div
      v-if="totalPages > 1"
      class="flex justify-center items-center space-x-2 mt-6"
    >
      <button
        @click="prevPage"
        :disabled="currentPage === 1"
        class="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
      >
        Prev
      </button>

      <span class="text-gray-800 dark:text-gray-200">
        Page {{ currentPage }} / {{ totalPages }}
      </span>

      <button
        @click="nextPage"
        :disabled="currentPage === totalPages"
        class="px-3 py-1 rounded bg-gray-200 dark:bg-gray-700 disabled:opacity-50"
      >
        Next
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useProducts } from '../Composable/useProducts'
import ProductCard from './ProductCard.vue'

const { products } = useProducts()

const currentPage = ref(1)
const itemsPerPage = 9
const selectedCategory = ref('')

// ✅ ดึง category ทั้งหมดจากสินค้า
const categories = computed(() => {
  const set = new Set(products.value.map(p => p.category))
  return Array.from(set)
})

// ✅ สินค้าหลัง filter
const filteredProducts = computed(() => {
  if (!selectedCategory.value) return products.value
  return products.value.filter(
    p => p.category === selectedCategory.value
  )
})

// ✅ pagination คิดจาก filteredProducts
const totalPages = computed(() =>
  Math.ceil(filteredProducts.value.length / itemsPerPage)
)

const paginatedProducts = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredProducts.value.slice(start, start + itemsPerPage)
})

// reset หน้าไปที่ 1 ทุกครั้งที่เปลี่ยน category
watch(selectedCategory, () => {
  currentPage.value = 1
})

function nextPage() {
  if (currentPage.value < totalPages.value) currentPage.value++
}
function prevPage() {
  if (currentPage.value > 1) currentPage.value--
}
</script>
