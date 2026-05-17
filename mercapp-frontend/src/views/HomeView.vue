<template>
  <div>
    <h1>Catálogo</h1>
    <div class="controls">
      <input v-model="searchQuery" placeholder="Buscar..." />
      <select v-model="selectedCategory">
        <option value="">Todas las categorías</option>
        <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
      </select>
    </div>
    <LoadingSpinner v-if="loading" />
    <ErrorMessage v-if="error" :message="error" @retry="loadData" />
    <div v-if="!loading && !error" class="product-grid">
      <ProductCard
        v-for="product in filteredProducts"
        :key="product.id"
        :product="product"
        @added-to-cart="handleAddToCart"
      />
      <p v-if="filteredProducts.length === 0" class="empty">No se encontraron productos.</p>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useProducts } from '@/composables/useProducts'
import { useCart } from '@/composables/useCart'
import ProductCard from '@/components/ProductCard.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'
import { useApi } from '@/composables/useApi'

const { data: products, loading, error, fetchProducts } = useProducts()
const { data: categories, fetchData: fetchCategories } = useApi()
const { addToCart } = useCart()

const searchQuery = ref('')
const selectedCategory = ref('')

async function loadData() {
  await fetchProducts()
  await fetchCategories('http://localhost:3000/api/categories')
}

onMounted(loadData)

const filteredProducts = computed(() => {
  let result = products.value || []
  if (searchQuery.value) {
    const q = searchQuery.value.toLowerCase()
    result = result.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
  }
  if (selectedCategory.value) {
    result = result.filter(p => p.categoryId == selectedCategory.value)
  }
  return result
})

function handleAddToCart(product) {
  addToCart(product)
}
</script>

<style scoped>
.controls { display: flex; gap: 1rem; margin: 1rem 0; flex-wrap: wrap; }

@media (max-width: 768px) {
  .controls { flex-direction: column; }
}
.controls input, .controls select { padding: 0.5rem; border-radius: 4px; border: 1px solid #ccc; }
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1.5rem; }
.empty { text-align: center; grid-column: 1/-1; }
</style>
