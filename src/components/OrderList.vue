<script setup>
import CardItem from './CardItem.vue'

defineProps({
  items: Array,
  hideButtons: Boolean,
})
</script>
<template>
  <div class="flex gap-10 flex-wrap">
    <CardItem
      v-for="item in items"
      :key="item.id"
      :title="item.title"
      :price="item.price"
      :imageUrl="item.imageUrl"
      :hideButtons="hideButtons"
      class="w-70"
    />
  </div>
</template>
