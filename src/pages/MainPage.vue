<script setup>
import CardList from '@/components/CardList.vue'
import SearchBar from '@/components/SearchBar.vue'
import { toggleFavoriteStatus, updateItems } from '@/services/fetchData.service'
import { inject } from 'vue'

const { itemsData } = inject('data')
const { cartButtonAction } = inject('cart')

const handleUpdateItems = async (filters, reactItems = itemsData) => {
  const newItems = await updateItems(filters)
  reactItems.value = newItems
}
</script>

<template>
  <SearchBar @update-items="handleUpdateItems" />
  <CardList
    :items="itemsData"
    @toggle-favorite-status="toggleFavoriteStatus"
    @cartButtonAction="cartButtonAction"
  />
</template>
