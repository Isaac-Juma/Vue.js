<template>
  <div class="landing-page m-10 grid grid-cols-4 grid-rows-2 gap-10 bg-gray-600 text-center">
    <div
      v-for="(brand, idx) in brands"
      :key="idx"
      class="bg-gray-500 p-6 rounded-lg shadow-lg text-center">

      <h2>Col {{ idx + 1 }}</h2>

      <img :src="brand.img" :alt="brand.name" class="mx-auto mb-2" />

      <p>{{ brand.name }}</p>

      <p>ksh {{ prices [idx] }}</p>

       <button class="bg-green-500 text-2xl w-20 h-10 rounded-4xl"
        :class="{car: iscar}">Order
      </button>

    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

// using Vite, So import images for correct path resolution:

import food from '../assets/foods/food.jpg'
import food1 from '../assets/foods/food1.jpg'
import food2 from '../assets/foods/food2.jpg'
import food3 from '../assets/foods/food3.jpg'
import food4 from '../assets/foods/food4.jpg'
import food5 from '../assets/foods/food5.jpg'
import food6 from '../assets/foods/food6.jpg'
import food7 from '../assets/foods/food7.jpg'
import MyBox from '../components/My-box.vue';

const brands = ref([
  { name: 'Rice + Meat', img: food , price: 300},
  { name: 'Pilau + Rinced Meat', img: food1 },
  { name: 'Rice + Beans Plain', img: food2 },
  { name: 'Rice + Roasted Chieken', img: food3 },
  { name: 'Pilau + Matumbo', img: food4 },
  { name: 'Brand 6', img: food5 },
  { name: 'Brand 7', img: food6 },
  { name: 'Brand 8', img: food7 },
])

const iscar = true;
const prices = ref([
    250, 300, 450, 500, 150, 200, 350,400
])
prices.value.sort((a, b)=> a-b);

//sort my array from smallest price to highest

</script>
