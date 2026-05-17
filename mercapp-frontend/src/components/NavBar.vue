<template>
  <nav class="navbar">
    <router-link to="/" class="logo">MercApp</router-link>
    <div class="nav-links">
      <router-link to="/">Inicio</router-link>
      <router-link to="/product/new">+ Nuevo</router-link>
      <router-link to="/cart">Carrito ({{ cartItemCount }})</router-link>
      <router-link to="/about">Acerca</router-link>
    </div>
  </nav>
</template>

<script setup>
import { computed } from 'vue'
import { useCart } from '@/composables/useCart'
const { items } = useCart()
const cartItemCount = computed(() => items.value.reduce((sum, i) => sum + i.quantity, 0))
</script>

<style scoped>
.navbar {
  display: flex; justify-content: space-between; align-items: center;
  padding: 1rem 2rem; background: #2c3e50; color: white;
}
.logo { font-size: 1.5rem; font-weight: bold; color: white; text-decoration: none; }
.nav-links a { color: white; margin-left: 1.5rem; text-decoration: none; transition: color 0.3s; }
.nav-links a:hover { color: #42b983; }
.nav-links a.router-link-exact-active { border-bottom: 2px solid #42b983; }
</style>
