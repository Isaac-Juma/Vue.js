<script setup>

import  Ensalogo from '../assets/Ensa-logo.png';
import banner from '../assets/banner.jpg'


</script>


<template>
    <header class="Header bg-black flex">
        <div class="logo">
            <img :src="Ensalogo" alt="Ensa-logo">
        </div>
        <div class="header-text text-center text-white text-4xl m-35">
            <p class="">SMOOTH WORK</p>
            <P class="">WORRY NOT </P>
            <P class="">WE HAVE YOUR BACK</P>
        </div>

        <!-- <div class="login text-2xl text-center text-green-600">
            <div class="login">login</div>
            <div class="signup">signup</div>
        </div>
        <div class="header-text text-2xl text-white">
            <h1>ENSA NETWORKING TECHNOLOGIES</h1>
                <p>Welcome To Ensa Mtandaoni</p>
                <p>Kasarani Elegance Network Providers</p>
        </div>
        <div class="banner">
            <img :src="banner" alt="ensa banner">
        </div> -->
    </header>

</template>
