import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'mercapp-cart'
// Singleton fuera de setup
const items = ref(JSON.parse(localStorage.getItem(STORAGE_KEY)) || [])

// Persistencia automática
watch(items, (newVal) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newVal))
}, { deep: true })

export function useCart() {
  const total = computed(() =>
    items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  )

  function addToCart(product, quantity = 1) {
    const existing = items.value.find(i => i.product.id === product.id)
    if (existing) {
      existing.quantity += quantity
    } else {
      items.value.push({ product, quantity })
    }
  }

  function removeFromCart(productId) {
    items.value = items.value.filter(i => i.product.id !== productId)
  }

  function updateQuantity(productId, quantity) {
    const item = items.value.find(i => i.product.id === productId)
    if (item) {
      item.quantity = Math.max(1, quantity)
    }
  }

  function clearCart() {
    items.value = []
  }

  return { items, total, addToCart, removeFromCart, updateQuantity, clearCart }
}
