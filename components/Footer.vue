<template>
  <footer class="bg-gray-300 dark:bg-black text-gray-800 dark:text-gray-100 p-6">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div>
        <h3 class="font-bold mb-2">About</h3>
        <ul>
          <li><a href="#" @click.prevent="scrollTop">Our Story</a></li>
          <li><a href="#" @click.prevent="scrollTop">Team</a></li>
        </ul>
      </div>
      <div>
        <h3 class="font-bold mb-2">Customer Service</h3>
        <ul>
          <li><a href="#" @click.prevent="scrollTop">FAQ</a></li>
          <li><a href="#" @click.prevent="scrollTop">Contact</a></li>
        </ul>
      </div>
      <div>
        <h3 class="font-bold mb-2">Quick Links</h3>
        <ul>
          <li><a href="#" @click.prevent="scrollTop">Shop</a></li>
          <li><a href="#" @click.prevent="scrollTop">Blog</a></li>
        </ul>
      </div>
      <div>
        <h3 class="font-bold mb-2">Social Media</h3>
        <ul>
          <li><a href="#" @click.prevent="scrollTop">Facebook</a></li>
          <li><a href="#" @click.prevent="scrollTop">Instagram</a></li>
        </ul>
      </div>
    </div>

    <div class="mt-6 text-center text-sm">
      &copy; 2025 BookStore
    </div>
  </footer>
</template>

<script setup lang="ts">
function scrollTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  })
}
</script>
