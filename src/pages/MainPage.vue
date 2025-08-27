<script setup>
import SearchBar from '@/components/SearchBar.vue'
// import { useData } from '@/composables/useData'

// const { updateItems, toggleFavoriteStatus, cartButtonAction } = useData()

defineProps({ items: Array, toggleFavoriteStatus: Function, cartButtonAction: Function })
</script>

<template>
  <SearchBar @update-items="(filters) => updateItems(filters)" />
  <CardList
    :items="items"
    :toggle-favorite-status="toggleFavoriteStatus"
    :cartButtonAction="cartButtonAction"
  />
</template>
