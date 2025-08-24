<script setup>
defineProps({
  id: Number,
  title: String,
  price: Number,
  imageUrl: String,
  isChecked: Boolean,
  isFavorite: Boolean,
  toggleFavoriteStatus: Function,
})
</script>

<template>
  <div
    class="border-slate-100 border-1 rounded-4xl relative p-4 shadow-md hover:-translate-y-5 transition"
  >
    <img
      class="size-8 absolute top-5 left-5 cursor-pointer active:opacity-50"
      :src="`${isFavorite ? '/like-2.svg' : '/like-1.svg'}`"
      alt="Liked/Unliked"
      @click="toggleFavoriteStatus()"
    />
    <img class="size-28 mt-1 ml-4 mb-3" :src="imageUrl" alt="Sneakers item" />
    <p class="mb-3">{{ title }}</p>
    <div class="flex justify-between items-end">
      <div>
        <p class="uppercase text-slate-300">Цена:</p>
        <b>{{ price }} руб.</b>
      </div>
      <img
        class="cursor-pointer active:opacity-50"
        :src="`${isChecked ? '/checked.svg' : '/plus.svg'}`"
        alt="Add to cart"
      />
    </div>
  </div>
</template>
