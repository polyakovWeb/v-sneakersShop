<script setup>
import CardItem from './CardItem.vue'

defineProps({
  items: Array,
  onFavoritePage: Boolean, //для страницы "Закладки"
  toggleFavoriteStatus: Function,
  cartButtonAction: Function,
})

const emit = defineEmits(['toggleFavoriteStatus', 'cartButtonAction'])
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
      :onFavoritePage="onFavoritePage"
      @toggle-favorite-status="emit('toggleFavoriteStatus', item)"
      @cartButtonAction="emit('cartButtonAction', item)"
    />
  </div>
</template>
