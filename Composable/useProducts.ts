import { ref, computed } from 'vue'
import axios from 'axios'

export interface Product {
  id: number
  name: string
  price: number
  image: string
  detail: string
  category: string
}

// Singleton state
const products = ref<Product[]>([])
const pending = ref(true)
const error = ref(false)
const selectedCategories = ref<string[]>([])

async function fetchProducts() {
  if (products.value.length > 0) return // fetch ครั้งเดียว
  try {
    const res = await axios.get('https://api.gameliveball.com/items')
    const data = res.data
    products.value = data.data.map((p: any) => ({
      id: p.id,
      name: p.bookname,
      price: p.price,
      image: p.photolink,
      detail: p.detail,
      category: p.category
    }))
  } catch (err) {
    console.error(err)
    error.value = true
  } finally {
    pending.value = false
  }
}

fetchProducts()

const filteredProducts = computed(() => {
  if (selectedCategories.value.length === 0) return products.value
  return products.value.filter(p => selectedCategories.value.includes(p.category))
})

const categories = computed(() => {
  const cats = products.value.map(p => p.category)
  return Array.from(new Set(cats))
})

export function useProducts() {
  return { products, pending, error, selectedCategories, filteredProducts, categories }
}
