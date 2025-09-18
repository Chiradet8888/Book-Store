<template>
  <header class="fixed top-0 left-0 w-full bg-gray-800 dark:bg-black text-white shadow-md z-50">
    <div class="container mx-auto flex justify-between items-center p-4">
      <h1 class="text-xl font-bold">BookStore</h1>
      <div class="flex space-x-4 items-center">
        <!-- Toggle Dark Mode -->
        <button
          @click="toggleTheme"
          class="p-2 rounded-full bg-gray-700 dark:bg-gray-600 hover:bg-gray-600 dark:hover:bg-gray-500 transition"
        >
          <SunIcon v-if="!isDark" class="h-5 w-5 text-yellow-400" />
          <MoonIcon v-else class="h-5 w-5 text-blue-400" />
        </button>

        <!-- Cart -->
        <button @click="isCartOpen = true" class="relative">
          🛒
          <span
            v-if="totalItems > 0"
            class="absolute -top-2 -right-2 bg-red-500 text-xs px-2 py-0.5 rounded-full"
          >
            {{ totalItems }}
          </span>
        </button>

        <!-- Login -->
        <button
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Login
        </button>
      </div>
    </div>

    <!-- Modal -->
    <CartModal :isOpen="isCartOpen" @close="isCartOpen = false" />
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCart } from '../Composable/useCart'
import { useTheme } from '../Composable/useTheme'
import { SunIcon, MoonIcon } from '@heroicons/vue/24/solid'
import CartModal from './CartModal.vue'

const isCartOpen = ref(false)
const cart = useCart()
const { isDark, toggleTheme } = useTheme()
const totalItems = cart.totalItems
</script>
