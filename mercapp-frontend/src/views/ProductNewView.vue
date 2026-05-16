<template>
  <div>
    <h1>Nuevo producto</h1>
    <ProductForm @save="handleSave" />
    <p v-if="success" class="success">Producto creado con éxito.</p>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useProducts } from '@/composables/useProducts'
import ProductForm from '@/components/ProductForm.vue'

const router = useRouter()
const { createProduct, loading, error } = useProducts()
const success = ref(false)

async function handleSave(formData) {
  await createProduct(formData)
  if (!error.value) {
    success.value = true
    setTimeout(() => router.push('/'), 1000)
  }
}
</script>

<style scoped>
.success { color: #42b983; text-align: center; margin-top: 1rem; }
</style>
