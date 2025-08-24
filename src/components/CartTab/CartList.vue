<script setup>
// import { useData } from '@/composables/useData'
import CartListItem from './CartListItem.vue'

defineProps({ cart: Array, deleteFromCart: Function })
</script>

<template>
  <div class="my-7 flex flex-col gap-4">
    <CartListItem
      v-for="(cartItem, index) in cart"
      :key="index"
      :title="cartItem.title"
      :price="cartItem.price"
      :imageUrl="cartItem.imageUrl"
      :deleteFromCart="() => deleteFromCart(cartItem)"
    />
  </div>
</template>
