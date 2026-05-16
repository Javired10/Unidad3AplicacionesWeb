<template>
  <div>
    <LoadingSpinner v-if="loading" />
    <ErrorMessage v-if="error" :message="error" @retry="fetchProduct(id)" />
    <div v-if="product">
      <ProductCard :product="product" detailed @added-to-cart="handleAddToCart" />
      <router-link :to="`/product/${id}/edit`" class="btn">Editar</router-link>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProducts } from '@/composables/useProducts'
import { useCart } from '@/composables/useCart'
import ProductCard from '@/components/ProductCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'

const route = useRoute()
const id = route.params.id
const { data: product, loading, error, fetchProduct } = useProducts()
const { addToCart } = useCart()

onMounted(() => fetchProduct(id))

function handleAddToCart(prod) {
  addToCart(prod)
}
</script>

<style scoped>
.btn {
  display: inline-block; margin-top: 1rem; padding: 0.5rem 1rem;
  background: #3498db; color: white; text-decoration: none; border-radius: 4px;
}
</style>
