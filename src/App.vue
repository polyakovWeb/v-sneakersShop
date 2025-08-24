<script setup>
import { onMounted } from 'vue'

import ShopHeader from './components/ShopHeader.vue'
import CardList from './components/CardList.vue'
import SearchBar from './components/SearchBar.vue'
import CartTab from './components/CartTab/CartTab.vue'
import { useData } from './composables/useData'

const {
  items,
  isCartOpened,
  cart,
  updateItems,
  toggleFavoriteStatus,
  toggleCartVisible,
  getItems,
  getFavorites,
  cartButtonAction,
  deleteFromCart,
  cartSum,
} = useData()

onMounted(async () => {
  await getItems()
  await getFavorites()
})
</script>

<template>
  <CartTab
    v-if="isCartOpened"
    :toggle-cart-visible="toggleCartVisible"
    :class="{ 'overflow-y-auto': isCartOpened }"
    :cart="cart"
    :deleteFromCart="deleteFromCart"
    :totalSum="cartSum(cart).total"
    :procentSum="cartSum(cart).procentSum"
  />
  <div class="w-4/5 m-auto bg-white rounded-xl my-21 shadow-xl">
    <ShopHeader :toggle-cart-visible :totalSum="cartSum(cart).total" />
    <div>
      <SearchBar @update-items="(filters) => updateItems(filters)" />
      <CardList
        :items="items"
        :toggle-favorite-status="toggleFavoriteStatus"
        :cartButtonAction="cartButtonAction"
      />
    </div>
  </div>
</template>
