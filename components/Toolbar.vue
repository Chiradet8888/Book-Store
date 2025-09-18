<template>
  <div class="flex justify-between items-center mb-4">
    <select
      v-model="sortBy"
      class="border rounded px-3 py-2 bg-white text-gray-800 dark:bg-gray-700 dark:text-white"
    >
      <option value="price">Price</option>
      <option value="popularity">Popularity</option>
      <option value="newest">Newest</option>
    </select>

    
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
const sortBy = ref('price')
</script>
