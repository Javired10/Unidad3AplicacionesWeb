<template>
  <div class="spinner-container">
    <div class="spinner"></div>
    <p>Cargando...</p>
  </div>
</template>
<style scoped>
.spinner-container { text-align: center; padding: 2rem; }
.spinner { width: 40px; height: 40px; border: 4px solid #ddd; border-top-color: #42b983; border-radius: 50%; animation: spin 0.8s linear infinite; margin: 0 auto 1rem; }
@keyframes spin { to { transform: rotate(360deg); } }
</style>
