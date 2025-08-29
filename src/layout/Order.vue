<template>
  <div>
    <h2>Order Status: {{ Order }}</h2>
    <div>
      <slot></slot> <!-- Displays the slot content -->
     </div>
  </div>
</template>  

<script setup>
const props = defineProps({
  Order: {
    type: String,
    required: true // Ensure the prop is required
  }
});
</script> 