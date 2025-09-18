import { defineStore } from 'pinia'

export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [] as CartItem[]
  }),
  getters: {
    totalItems: (state) => state.items.reduce((acc, i) => acc + i.quantity, 0),
    totalPrice: (state) => state.items.reduce((acc, i) => acc + i.price * i.quantity, 0)
  },
  actions: {
    addToCart(product: Omit<CartItem, 'quantity'>) {
      const exist = this.items.find(i => i.id === product.id)
      if (exist) {
        exist.quantity++
      } else {
        this.items.push({ ...product, quantity: 1 })
      }
    },
    removeFromCart(productId: number) {
      this.items = this.items.filter(i => i.id !== productId)
    }
  }
})
