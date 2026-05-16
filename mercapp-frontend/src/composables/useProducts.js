import { useApi } from './useApi'

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export function useProducts() {
  const { data, loading, error, fetchData } = useApi()

  async function fetchProducts() {
    await fetchData(`${API_BASE}/products`)
  }

  async function fetchProduct(id) {
    await fetchData(`${API_BASE}/products/${id}`)
  }

  async function createProduct(product) {
    await fetchData(`${API_BASE}/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    })
  }

  async function updateProduct(id, product) {
    await fetchData(`${API_BASE}/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    })
  }

  async function deleteProduct(id) {
    await fetchData(`${API_BASE}/products/${id}`, { method: 'DELETE' })
  }

  return { data, loading, error, fetchProducts, fetchProduct, createProduct, updateProduct, deleteProduct }
}
