<script setup>
import CardItem from './CardItem.vue'

defineProps({
  items: Array,
  toggleFavoriteStatus: Function,
  cartButtonAction: Function,
})
</script>

<template>
  <div v-auto-animate class="grid grid-cols-3 lg:grid-cols-4 gap-10 p-12">
    <CardItem
      v-for="item in items"
      :key="item.id"
      :title="item.title"
      :price="item.price"
      :imageUrl="item.imageUrl"
      :isAddedToCart="item.isAddedToCart"
      :isFavorite="item.isFavorite"
      :toggle-favorite-status="() => toggleFavoriteStatus(item)"
      :cartButtonAction="() => cartButtonAction(item)"
    />
  </div>
</template>
