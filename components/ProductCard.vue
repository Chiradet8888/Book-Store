<template>
  <div
    class=" rounded p-4 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100"
  >
    <img
      :src="imageSrc"
      @error="onImageError"
      class="w-full h-48 object-cover rounded transition-transform duration-300 hover:scale-105"
    />
    <h3 class="font-semibold mt-2">{{ product.name }}</h3>
    <p class="text-gray-500 dark:text-gray-300 text-sm mt-1">
      {{ product.detail }}
    </p>
    <p class="mt-1">฿{{ product.price }}</p>
    <button
      @click="addToCart"
      class="bg-green-600 text-white dark:bg-green-500 py-1 px-4 rounded mt-2 hover:bg-green-700 dark:hover:bg-green-600"
    >
      Add to Cart
    </button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useCart } from '../Composable/useCart'
import type { Product } from '../Composable/useProducts'

const props = defineProps<{ product: Product }>()
const cart = useCart()

// ✅ ตั้งค่าเริ่มต้นเป็นรูปจาก API
const imageSrc = ref(props.product.image)

function onImageError() {
  // ✅ ถ้าโหลดรูปไม่ได้ → ใช้ fallback
  imageSrc.value = '/image-not-found.png' // ใส่ไฟล์ fallback.jpg ไว้ใน public/
}

function addToCart() {
  cart.addToCart({
    id: props.product.id,
    name: props.product.name,
    price: props.product.price,
    image: imageSrc.value
  })
}
</script>
