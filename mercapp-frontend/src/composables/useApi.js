import { ref } from 'vue'

export function useApi() {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)
  let controller = null

  async function fetchData(url, options = {}) {
    loading.value = true
    error.value = null
    data.value = null

    controller = new AbortController()
    const signal = controller.signal

    try {
      const response = await fetch(url, { ...options, signal })
      if (!response.ok) {
        const errData = await response.json().catch(() => ({}))
        throw new Error(errData.error || `Error ${response.status}`)
      }
      if (response.status !== 204) { // No Content
        data.value = await response.json()
      }
    } catch (err) {
      if (err.name === 'AbortError') return
      // Un reintento simple
      try {
        const retryResponse = await fetch(url, { ...options })
        if (!retryResponse.ok) throw err
        if (retryResponse.status !== 204) {
          data.value = await retryResponse.json()
        }
        error.value = null
      } catch (retryErr) {
        error.value = retryErr.message
      }
    } finally {
      loading.value = false
    }
  }

  function abort() {
    if (controller) controller.abort()
  }

  return { data, loading, error, fetchData, abort }
}
