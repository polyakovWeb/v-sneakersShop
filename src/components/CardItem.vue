<script setup>
defineProps({
  title: String,
  price: Number,
  imageUrl: String,
  isFavorite: Boolean,
  isAddedToCart: Boolean,
  onFavoritePage: Boolean,
  toggleFavoriteStatus: Function,
  cartButtonAction: Function,
})

const emit = defineEmits(['toggleFavoriteStatus', 'cartButtonAction'])
</script>

<template>
  <div
    class="border-slate-100 border-1 rounded-4xl relative p-4 shadow-md hover:-translate-y-5 transition"
  >
    <img
      v-if="!onFavoritePage"
      class="size-8 absolute top-5 left-5 cursor-pointer active:opacity-50"
      :src="`${isFavorite ? '/like-2.svg' : '/like-1.svg'}`"
      alt="Liked/Unliked"
      @click="emit('toggleFavoriteStatus')"
    />
    <img class="size-28 mt-1 ml-4 mb-3" :src="imageUrl" alt="Sneakers item" />
    <p class="mb-3">{{ title }}</p>
    <div class="flex justify-between items-end">
      <div>
        <p class="uppercase text-slate-300">Цена:</p>
        <b>{{ price }} руб.</b>
      </div>
      <img
        v-if="!onFavoritePage"
        class="cursor-pointer active:opacity-50"
        :src="`${isAddedToCart ? '/checked.svg' : '/plus.svg'}`"
        alt="Add to cart"
        @click="emit('cartButtonAction')"
      />
    </div>
  </div>
</template>
