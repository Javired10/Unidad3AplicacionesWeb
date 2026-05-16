<template>
  <div class="product-card" :class="{ detailed }">
    <router-link v-if="!detailed" :to="`/product/${product.id}`">
      <img :src="product.imageUrl" :alt="product.name" class="main-img" />
    </router-link>
    <img v-else :src="product.imageUrl" :alt="product.name" class="main-img" />
    <h3>{{ product.name }}</h3>
    <p v-if="!detailed">{{ product.description.substring(0, 80) }}…</p>
    <p v-else>{{ product.description }}</p>
    <span class="price">${{ product.price }}</span>
    <span class="stock">Stock: {{ product.stock }}</span>
    <button class="add-btn" @click="$emit('added-to-cart', product)">Añadir al carrito</button>
  </div>
</template>

<script setup>
defineProps({
  product: { type: Object, required: true },
  detailed: { type: Boolean, default: false }
})
defineEmits(['added-to-cart'])
</script>

<style scoped>
.product-card {
  background: white; border-radius: 12px; padding: 1rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1); transition: transform 0.2s;
  display: flex; flex-direction: column;
}
.product-card:hover { transform: translateY(-3px); }
.main-img { width: 100%; height: 180px; object-fit: cover; border-radius: 8px; margin-bottom: 0.5rem; }
.price { font-weight: bold; color: #2c3e50; }
.stock { color: #666; font-size: 0.9rem; }
.add-btn {
  margin-top: auto; background: #42b983; color: white; border: none;
  padding: 0.5rem; border-radius: 6px; cursor: pointer;
}
</style>
