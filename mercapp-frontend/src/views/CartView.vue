<template>
  <div>
    <h1>Carrito de compras</h1>
    <div v-if="items.length === 0">El carrito está vacío</div>
    <div v-else>
      <div v-for="item in items" :key="item.product.id" class="cart-item">
        <img :src="item.product.imageUrl" alt="" class="thumb" />
        <div class="info">
          <strong>{{ item.product.name }}</strong>
          <p>Precio: ${{ item.product.price }}</p>
          <div class="qty">
            <button @click="updateQuantity(item.product.id, item.quantity - 1)">-</button>
            <span>{{ item.quantity }}</span>
            <button @click="updateQuantity(item.product.id, item.quantity + 1)">+</button>
          </div>
        </div>
        <button @click="removeFromCart(item.product.id)" class="remove">Quitar</button>
      </div>
      <div class="total">Total: ${{ total.toFixed(2) }}</div>
      <button @click="clearCart" class="clear-btn">Vaciar carrito</button>
    </div>
  </div>
</template>

<script setup>
import { useCart } from '@/composables/useCart'
const { items, total, removeFromCart, updateQuantity, clearCart } = useCart()
</script>

<style scoped>
.cart-item { display: flex; align-items: center; gap: 1rem; margin: 1rem 0; background: white; padding: 1rem; border-radius: 8px; }
.thumb { width: 60px; height: 60px; object-fit: cover; border-radius: 6px; }
.qty button { width: 30px; height: 30px; }
.total { font-size: 1.5rem; margin: 1rem 0; }
.clear-btn { background: #e74c3c; color: white; border: none; padding: 0.5rem 1rem; border-radius: 4px; cursor: pointer; }
</style>
