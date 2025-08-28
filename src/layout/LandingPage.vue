<template>

    <div class="landing-page m-10
        grid grid-cols-4 grid-rows-2 gap-10
        bg-gradient-to-r from-white to-blue-500">
    
        <div class="grid-cols-1 bg-amber-300 p-6 rounded-lg shadow-lg">
            <h1> col 1</h1>
            <p> helloe </p>
            <p> heoo </p>
            <p> ooooo </p>
            <img src="../assets//vue.svg">
        </div>

        <div class="grid-col-2 bg-pink-500">
            <h2 >col 2</h2>
            <img src="../assets/logo2.jpg">
        </div>

        <div class="grid-col-3 bg-red-400">
            <h3>Col 3</h3>
            <img src="../assets/logo.jpg">
        </div>

        <div class="bg-blue-500 grid-cols-4">
            <h3>col 4</h3>
            <img src="../assets/logo2.jpg">
        </div>

        <div class="bg-red-600">
            <h4>Col 5</h4>
            <img src="../assets/logo.jpg">
        </div>

        <div class="bg-orange-500">
            <h5> Col 6</h5>
            <img src="../assets//logo2.jpg">
        </div>

        <div class="bg-white">
            <h6>Col 7</h6>
            <img src="../assets//logo2.jpg" alt="logo">
        </div>

        <div class="bg-black text-white">
            <h6>Col 8</h6>
            <img src="../assets/vue.svg">
        </div>
   </div>
</template>

<script setup>
const landingPage = document.getElementsByClassName('landing-page');
landingPage.item 
console.log(landingPage)

</script>