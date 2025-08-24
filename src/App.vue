<script setup>
import { onMounted, ref } from 'vue'

import ShopHeader from './components/ShopHeader.vue'
import CardList from './components/CardList.vue'
import SearchBar from './components/SearchBar.vue'
import CartTab from './components/CartTab/CartTab.vue'
import { getItems } from './service/data.services'
import axios from 'axios'

const items = ref([])
const favorites = ref([])
const isCartOpened = ref(false)

const updateItems = async (filters) => {
  const newItems = await getItems(filters)
  items.value = newItems
}

const toggleCartVisible = () => {
  isCartOpened.value = !isCartOpened.value
  document.body.style.overflow = isCartOpened.value ? 'hidden' : 'auto'
}

const getFavorites = async () => {
  const { data: favItems } = await axios.get(`${import.meta.env.VITE_API_URL}/favorites`)
  favorites.value = favItems

  const newItemsArr = items.value.map((oldItem) => {
    const favItem = favItems.find((newItem) => oldItem.id === newItem.allItemsID)

    if (favItem) {
      return { ...oldItem, isFavorite: true, favoriteItemsID: favItem.favoriteItemsID }
    }

    return { ...oldItem, isFavorite: false, favoriteItemsID: null }
  })
  return newItemsArr
}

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
      <CardList :items="items" />
    </div>
  </div>
</template>
