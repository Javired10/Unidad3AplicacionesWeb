<template>
  <div>
    <LoadingSpinner v-if="loading" />
    <ErrorMessage v-if="error" :message="error" @retry="fetchProduct(id)" />
    <div v-if="product">
      <ProductCard :product="product" detailed @added-to-cart="handleAddToCart" />
      <div class="actions">
        <router-link to="/" class="btn secondary">Volver al inicio</router-link>
        <router-link :to="`/product/${id}/edit`" class="btn">Editar</router-link>
        <button @click="handleDelete" class="btn danger">Eliminar</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProducts } from '@/composables/useProducts'
import { useCart } from '@/composables/useCart'
import ProductCard from '@/components/ProductCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'

const route = useRoute()
const router = useRouter()
const id = route.params.id
const { data: product, loading, error, fetchProduct, deleteProduct } = useProducts()
const { addToCart } = useCart()

onMounted(() => fetchProduct(id))

function handleAddToCart(prod) {
  addToCart(prod)
}

async function handleDelete() {
  if (confirm('¿Estás seguro de que deseas eliminar este producto?')) {
    await deleteProduct(id)
    router.push('/')
  }
}
</script>

<style scoped>
.actions { display: flex; gap: 1rem; margin-top: 1rem; flex-wrap: wrap; }
.btn {
  display: inline-block; padding: 0.5rem 1rem;
  background: #3498db; color: white; text-decoration: none; border-radius: 4px;
  border: none; cursor: pointer; font-family: inherit;
}
.btn.secondary { background: #95a5a6; }
.btn.danger { background: #e74c3c; }
.btn:hover { opacity: 0.9; }
</style>
