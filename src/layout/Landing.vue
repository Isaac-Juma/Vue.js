<template>
    <!-- LANDING PAGE -->

    <div class="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-2">
    
        <!--The div for logo img -->
        <div class="grid-cols-1">
            <p class="text-center text-3xl">Fast Speed</p>
            <img :src="Ensabanner" alt="ensa-banner" class="h-100"
        >
        </div>

     <!-- box no 2 for speed informations-->
        <div class= "text-3xl text-center mt-20 grid-cols-2 flex flex-col p-20">
            <p><u>SPEED IS OUR NO 1 PRIORITY</u> </p>
            <p>Fast Speed <br> Light Browsing <br> Just on time</p>

        </div>

        <div class="">
            <p class="text-3xl text-center"></p>
        </div>
        <div class=""><br>
            <h1>Order form</h1>
            <form>
                
                <Myprops Order="Order"></Myprops>
                <input type="text" v-model="FormHandler" /> <br>
                <button v-on:submit="HandleEvent">SUBMIT</button>
                
            </form>
        </div>
    </div>

<!-- //shorten this by wrapping them in a v-for and use array to manipulate it  -->
    <div class="bg-gray-700 grid grid-rows-4 gap-8 text-center">
        <div class="grid grid-rows-1 border-8 border-red-400">
            <h1>WHY US</h1>
        </div>

        <div class="grid grid-rows-2 border-8 border-orange-400">
            <p>ABOUT US</p>
        </div>

        
        <div class="grid grid-rows-3 border-8 border-green-500">
             <p>OUR SERVICES</p>
        </div>

        <div class="grid grid-rows-4 border-8 border-amber-600">
            <p>REVIEWS</p>
        </div>
    </div>
       
</template>


<script setup>

import Ensabanner from '../assets/Ensabanner.png'

</script>