<script setup>
import { onMounted, ref } from 'vue'

import ShopHeader from './components/ShopHeader.vue'
import CardList from './components/CardList.vue'
import SearchBar from './components/SearchBar.vue'
import CartTab from './components/CartTab/CartTab.vue'
import { getItems } from './service/data.services'

const items = ref([])
const isCartOpened = ref(false)

const updateItems = async (filters) => {
  items.value = await getItems(filters)
}

const toggleCartVisible = () => {
  isCartOpened.value = !isCartOpened.value
  document.body.style.overflow = isCartOpened.value ? 'hidden' : 'auto'
}

onMounted(async () => {
  items.value = await getItems()
})
</script>

<template>
  <CartTab v-if="isCartOpened" :toggle-cart-visible :class="{ 'overflow-y-auto': isCartOpened }" />
  <div class="w-4/5 m-auto bg-white rounded-xl my-21 shadow-xl">
    <ShopHeader :toggle-cart-visible />
    <div>
      <SearchBar @update-items="(filters) => updateItems(filters)" />
      <CardList :items="items" />
    </div>
  </div>
</template>
