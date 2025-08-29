<template>
  <div class="Menu bg-black text-white text-center">
    <button 
      @click="toggleMenu" 
      class="bg-red-500 w-full text-center h-12 flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-red-600"
      :class="{ 'rounded-b-none': isOpen }"
    >
      <span class="font-bold text-lg"><u>MENU</u></span>
      <span class="ml-2 transform transition-transform duration-300" 
            :class="{ 'rotate-180': isOpen }"> > </span>
    </button>
    
    <button>
        
    </button>
    
    <div 
      v-show="isOpen" 
      class="overflow-hidden transition-all duration-300 ease-in-out"
      :style="{ maxHeight: isOpen ? '1000px' : '0px' }"
    >
    <menu class="pt-2">
        <slot> </slot>  <!--  default rendering -->
        <slot name="Breakfast"></slot>
        <slot name="Lunch"></slot>
        <slot name="Drinks"></slot>
        <slot name="Supper"></slot>
        <slot name="Whatdoyouwant"></slot>
    </menu>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const isOpen = ref(false)

function toggleMenu() {
  isOpen.value = !isOpen.value
}
</script>
