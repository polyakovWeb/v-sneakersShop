<script setup>
defineProps({
  title: String,
  info: String,
  imgUrl: String,
})
</script>

<template>
  <div class="flex flex-col items-center justify-center">
    <p class="font-semibold">{{ title }}</p>
    <p class="opacity-40 text-center">{{ info }}</p>
    <img class="size-30" :src="imgUrl" alt="Order status" />
  </div>
</template>
