<script setup>
import CardItem from './CardItem.vue'

defineProps({ items: Array, toggleFavoriteStatus: Function })
</script>

<template>
  <div class="grid grid-cols-3 lg:grid-cols-4 gap-10 p-12">
    <CardItem
      v-for="item in items"
      :key="item.id"
      :title="item.title"
      :price="item.price"
      :imageUrl="item.imageUrl"
      :isChecked="item.isChecked"
      :isFavorite="item.isFavorite"
      :toggle-favorite-status="() => toggleFavoriteStatus(item)"
    />
  </div>
</template>
