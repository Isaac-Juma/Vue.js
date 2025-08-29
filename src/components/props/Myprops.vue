<script setup>
import { ref } from 'vue';
import Order from '../../layout/Order.vue';
import { defineProps } from 'vue';


const OOrder =defineProps ({
    name: String,
    price: Number,
    comments: String,
    brands: String,
    description:String,
    likes: Number,
    Order: String,
});

//  Reviews = ({
//     name: String,
//     ratings: Number
// })

</script>

<template>
    <form class="w-100 h-50  text-center rounded-2xl">
        <input class=
             "w-60 h-20 bg-blue-950 text-white text-center rounded-2xl" 
            type="text" 
            placeholder="MAKE YOUR ORDER HERE PLEASE">
            <br>
        <button class="w-40 h-20 bg-red-600 rounded-4xl">ORDER</button>
    </form>
    
</template>