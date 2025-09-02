<script setup>
import TurnBackButton from './TurnBackButton.vue'

defineProps({
  emojiImg: String,
  title: String,
  comment: String,
})
</script>

<template>
  <div class="flex flex-col items-center justify-center h-screen">
    <img :src="emojiImg" alt="Favorits is empty" class="size-18 mb-7" />
    <div class="flex flex-col items-center">
      <p class="font-semibold text-2xl mb-3">{{ title }}</p>
      <p class="opacity-40 mb-18">{{ comment }}</p>
    </div>
    <TurnBackButton />
  </div>
</template>
