<script setup>
import { ref } from 'vue';
const Reviews = ref('');

</script>

<template>
    <p>PLEASE ENTER YOUR REVIEW HERE </p>
    <form>
        <input type="text" placeholder="Your Review ">
        <button type="submit">ENTER</button>
    </form>
</template>