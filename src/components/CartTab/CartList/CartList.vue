<script setup>
import { inject } from 'vue'
import CartListItem from './CartListItem.vue'

defineProps({ cart: Array })

const { deleteFromCart } = inject('cart')
</script>

<template>
  <div v-auto-animate class="my-7 flex flex-col gap-4">
    <CartListItem
      v-for="(cartItem, index) in cart"
      :key="index"
      :title="cartItem.title"
      :price="cartItem.price"
      :imageUrl="cartItem.imageUrl"
      @deleteFromCart="deleteFromCart(cartItem)"
    />
  </div>
</template>
