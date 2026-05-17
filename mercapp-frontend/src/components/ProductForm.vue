<template>
  <form @submit.prevent="handleSubmit" class="product-form">
    <div class="field">
      <label>Nombre</label>
      <input v-model="form.name" required />
      <span v-if="errors.name" class="error">{{ errors.name }}</span>
    </div>
    <div class="field">
      <label>Descripción</label>
      <textarea v-model="form.description"></textarea>
    </div>
    <div class="field">
      <label>Precio</label>
      <input v-model.number="form.price" type="number" step="0.01" required />
      <span v-if="errors.price" class="error">{{ errors.price }}</span>
    </div>
    <div class="field">
      <label>Categoría</label>
      <select v-model.number="form.categoryId" required>
        <option disabled value="">Seleccione</option>
        <option v-for="cat in categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
      </select>
      <span v-if="errors.categoryId" class="error">{{ errors.categoryId }}</span>
    </div>
    <div class="field">
      <label>Stock</label>
      <input v-model.number="form.stock" type="number" min="0" required />
      <span v-if="errors.stock" class="error">{{ errors.stock }}</span>
    </div>
    <div class="field">
      <label>URL de imagen</label>
      <input v-model="form.imageUrl" type="url" required />
      <span v-if="errors.imageUrl" class="error">{{ errors.imageUrl }}</span>
    </div>
    <button type="submit" class="btn primary">Guardar</button>
    <p v-if="submitError" class="submit-error">{{ submitError }}</p>
  </form>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useApi } from '@/composables/useApi'

const props = defineProps({
  product: { type: Object, default: null }
})

const emit = defineEmits(['save'])

const { data: categories, fetchData } = useApi()
onMounted(() => fetchData('http://localhost:3000/api/categories'))

const form = reactive({
  name: props.product?.name || '',
  description: props.product?.description || '',
  price: props.product?.price || 0,
  categoryId: props.product?.categoryId || '',
  stock: props.product?.stock || 0,
  imageUrl: props.product?.imageUrl || 'https://picsum.photos/200',
})

const errors = reactive({})
const submitError = ref('')

function validate() {
  const err = {}
  if (!form.name.trim()) err.name = 'El nombre es obligatorio'
  if (!form.price || form.price <= 0) err.price = 'Precio debe ser > 0'
  if (!form.categoryId) err.categoryId = 'Seleccione una categoría'
  if (form.stock < 0 || !Number.isInteger(form.stock)) err.stock = 'Stock debe ser entero >= 0'
  try { new URL(form.imageUrl) } catch { err.imageUrl = 'URL inválida' }
  Object.assign(errors, err)
  return Object.keys(err).length === 0
}

function handleSubmit() {
  submitError.value = ''
  if (validate()) {
    emit('save', { ...form, price: parseFloat(form.price), stock: parseInt(form.stock), categoryId: parseInt(form.categoryId) })
  }
}
</script>

<style scoped>
.product-form { max-width: 500px; margin: 0 auto; background: white; padding: 2rem; border-radius: 8px; }
.field { margin-bottom: 1rem; display: flex; flex-direction: column; }
.field label { font-weight: bold; margin-bottom: 0.3rem; }
.field input, .field select, .field textarea { padding: 0.5rem; border: 1px solid #ddd; border-radius: 4px; }
.error { color: #e74c3c; font-size: 0.9rem; }
.submit-error { color: #e74c3c; margin-top: 0.5rem; }
.btn.primary { background: #42b983; color: white; border: none; padding: 0.7rem 1.5rem; border-radius: 4px; cursor: pointer; transition: background 0.3s; }
.btn.primary:hover { background: #359e6c; }
</style>
