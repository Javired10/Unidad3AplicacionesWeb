<template>
  <div>
    <h1>Editar producto</h1>
    <div v-if="loadingProduct">Cargando...</div>
    <ErrorMessage v-if="loadError" :message="loadError" @retry="fetchProduct(id)" />
    <ProductForm v-if="product" :product="product" @save="handleSave" />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProducts } from '@/composables/useProducts'
import ProductForm from '@/components/ProductForm.vue'
import ErrorMessage from '@/components/ErrorMessage.vue'

const route = useRoute()
const router = useRouter()
const id = route.params.id
const { data: product, loading: loadingProduct, error: loadError, fetchProduct, updateProduct } = useProducts()

onMounted(() => fetchProduct(id))

async function handleSave(formData) {
  await updateProduct(id, formData)
  if (!loadError.value) router.push(`/product/${id}`)
}
</script>
