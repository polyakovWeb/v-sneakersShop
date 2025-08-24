<script setup>
import CartFooter from './CartFooter.vue'
import CartHeader from './CartHeader.vue'
import CartList from './CartList.vue'
defineProps({
  cart: Array,
  toggleCartVisible: Function,
  deleteFromCart: Function,
  totalSum: Number,
  procentSum: Number,
})
</script>

<template>
  <div
    class="fixed top-0 left-0 z-1 w-full h-full bg-black opacity-70"
    @click="toggleCartVisible"
  ></div>

  <div
    class="cart bg-white fixed right-0 top-0 w-2/5 h-full z-2 p-8 pr-5 pb-2 flex flex-col overflow-auto"
  >
    <CartHeader :toggle-cart-visible />
    <CartList :deleteFromCart="deleteFromCart" :cart="cart" />
    <CartFooter class="justify-self-end mt-auto" :totalSum="totalSum" :procentSum="procentSum" />
  </div>
</template>

<style scoped>
.cart {
  scrollbar-gutter: stable;
}
</style>
