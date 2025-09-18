<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
  >
    <div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg w-96 p-4 relative">
      <h2 class="text-xl font-semibold mb-4 text-gray-900 dark:text-gray-100">
        🛒 Cart
      </h2>

      <div v-if="cart.state.items.length === 0" class="text-gray-500 dark:text-gray-400">
        Your cart is empty
      </div>

      <ul v-else class="space-y-3 max-h-64 overflow-y-auto">
        <li
          v-for="item in cart.state.items"
          :key="item.id"
          class="flex items-center justify-between border-b pb-2"
        >
          <img
            :src="item.image"
            class="w-12 h-12 object-cover rounded"
            alt="product"
          />

          <div class="flex-1 ml-3">
            <p class="font-medium text-gray-900 dark:text-gray-100">{{ item.name }}</p>
            <p class="text-sm text-gray-600 dark:text-gray-300">
              ฿{{ item.price }} x {{ item.quantity }}
            </p>
          </div>

          <!-- ✅ ปุ่มลบเป็น trash icon -->
          <button
            @click="cart.removeFromCart(item.id)"
            class="text-red-500 hover:text-red-700 p-1"
          >
            <TrashIcon class="h-5 w-5" />
          </button>
        </li>
      </ul>

      <div class="mt-4 flex justify-between font-semibold text-gray-900 dark:text-gray-100">
        <span>Total:</span>
        <span>฿{{ cart.totalPrice }}</span>
      </div>

      <button
        @click="$emit('close')"
        class="mt-4 w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
      >
        Close
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCart } from '../Composable/useCart'
import { TrashIcon } from '@heroicons/vue/24/solid'

const props = defineProps<{ isOpen: boolean }>()
const cart = useCart()
</script>
