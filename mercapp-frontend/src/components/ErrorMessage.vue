<template>
  <div class="error-box">
    <p>{{ message }}</p>
    <button @click="$emit('retry')">Reintentar</button>
  </div>
</template>
<script setup>
defineProps({ message: String })
defineEmits(['retry'])
</script>
<style scoped>
.error-box { background: #ffe6e6; border: 1px solid #ff4d4d; padding: 1rem; border-radius: 8px; text-align: center; margin: 1rem 0; }
</style>
