<script setup>
defineProps({
  title: String,
  price: Number,
  imageUrl: String,
})
const emit = defineEmits(['deleteFromCart'])
</script>

<template>
  <div class="flex p-5 pr-10 border rounded-xl border-slate-300 relative items-center gap-5">
    <img :src="imageUrl" alt="Sneackers img" class="size-16" />
    <div class="text-sm">
      <p>{{ title }}</p>
      <span class="font-bold">{{ price }} руб.</span>
    </div>
    <button class="absolute right-5 bottom-5 cursor-pointer">
      <img
        class="opacity-40 hover:opacity-70 active:opacity-100"
        src="/close.svg"
        alt="Delete from cart"
        @click="emit('deleteFromCart')"
      />
    </button>
  </div>
</template>
