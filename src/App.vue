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
  updateItems,
  toggleFavoriteStatus,
  toggleCartVisible,
  getItems,
  getFavorites,
} = useData()

onMounted(async () => {
  items.value = await getItems()
  items.value = await getFavorites()
})
</script>

<template>
  <CartTab v-if="isCartOpened" :toggle-cart-visible :class="{ 'overflow-y-auto': isCartOpened }" />
  <div class="w-4/5 m-auto bg-white rounded-xl my-21 shadow-xl">
    <ShopHeader :toggle-cart-visible />
    <div>
      <SearchBar @update-items="(filters) => updateItems(filters)" />
      <CardList :items="items" :toggle-favorite-status="toggleFavoriteStatus" />
    </div>
  </div>
</template>
