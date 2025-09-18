<template>
  <div class="min-h-screen pt-20 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
    <Header />
    <main class="container mx-auto px-6">
      <ProductList />
    </main>
    <Footer />
  </div>
</template>

<script setup lang="ts">
import Header from '~/components/Header.vue'
import ProductList from '~/components/ProductList.vue'
import Footer from '~/components/Footer.vue'
</script>
