<script setup>
import { ref } from 'vue';

const Feedbacks = ref('');
</script>

<template>
    <p>GIVE US YOUR FEEDBACK</p>
    <p>RATE OUR SERVICES</p>
    <input type="text" id="feedback" placeholder="Write Your Message Here">
    <button type="submit">SEND</button>
</template>