// composable/useCart.ts
import { reactive, computed } from 'vue'

const state = reactive({
  items: [] as { id: number; name: string; price: number; image: string; quantity: number }[]
})

function addToCart(product: { id: number; name: string; price: number; image: string }) {
  const existing = state.items.find(item => item.id === product.id)
  if (existing) {
    existing.quantity++
  } else {
    state.items.push({ ...product, quantity: 1 })
  }
}

function removeFromCart(id: number) {
  const index = state.items.findIndex(item => item.id === id)
  if (index !== -1) {
    state.items.splice(index, 1)
  }
}

const totalItems = computed(() =>
  state.items.reduce((sum, item) => sum + item.quantity, 0)
)

const totalPrice = computed(() =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
)

export function useCart() {
  return { state, addToCart, removeFromCart, totalItems, totalPrice }
}
