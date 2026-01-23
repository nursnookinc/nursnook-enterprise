<template>
  <div>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
// App-level setup
useHead({
  htmlAttrs: {
    lang: 'en'
  },
  meta: [
    { name: 'format-detection', content: 'telephone=no' }
  ]
})
</script>
