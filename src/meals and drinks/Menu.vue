<script setup>
//import all meals and inject them in Menu using SLOTS
//also modify my menu show meals only when the Menu button is clicked
import Menu from '../components/Menu.vue';
import Breakfast from './Breakfast.vue';
import Lunch from './Lunch.vue';
import Drinks from './Drinks.vue';
import Supper from './Supper.vue';

</script>
<!-- master slots  -->
<template>
  <div class="w-20 h-10 bg-green-600">
    <Menu>
  
      <template #Breakfast>
        <Breakfast />
      </template>

      <template #Lunch>
        <Lunch />
      </template>

      <template #Drinks>
        <Drinks />
      </template>

      <template #Supper>
        <Supper />
      </template>

    </Menu>
    <h1>hello</h1>
  </div>
</template>