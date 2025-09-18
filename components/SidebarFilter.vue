<template>
  <div class="w-60 bg-gray-100 dark:bg-gray-900 p-4 rounded space-y-4">
    <h2 class="font-bold mb-2 text-gray-800 dark:text-gray-100">Category</h2>

    <div v-for="cat in categories" :key="cat">
      <label class="flex items-center space-x-2 text-gray-700 dark:text-gray-200">
        <input
          type="checkbox"
          :value="cat"
          v-model="selectedCategories"
          class="accent-blue-600"
        />
        <span>{{ cat }}</span>
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useProducts } from '../Composable/useProducts'

const { selectedCategories, categories } = useProducts()
</script>
