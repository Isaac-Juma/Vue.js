<script setup>

</script>

<template>

  <nav>
    <ul class="
      bg-gray-600 flex space-x-32 p-4 text-center
      m-10">
      <li><RouterLink to="/">Home</RouterLink></li>
      <li><RouterLink to="/about">About</RouterLink></li>
      <li><RouterLink to="/contact">Contact</RouterLink></li>
      <li><RouterLink to="/services">Services</RouterLink></li>
    </ul>
  </nav>
 <RouterView />
</template>