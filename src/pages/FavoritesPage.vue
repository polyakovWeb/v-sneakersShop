<script setup>
import CardList from '@/components/CardList.vue'
import TurnBackButton from '@/components/TurnBackButton.vue'
import { getFavorites, getItems } from '@/services/fetchData.service'
import { onMounted, ref } from 'vue'

const favData = ref([])

onMounted(async () => {
  // получение всех товаров
  const allItems = await getItems()
  // получение избранных товаров
  const fullInfo = await getFavorites(allItems)
  // оставляем лишь избранные товары
  favData.value = fullInfo.filter((item) => item.isFavorite)
})
</script>

<template>
  <div v-if="favData.length <= 0" class="flex flex-col items-center justify-center h-screen">
    <img src="/emoji-1.png" alt="Favorits is empty" class="size-18 mb-7" />
    <div class="flex flex-col items-center">
      <p class="font-semibold text-2xl mb-3">Закладок нет :(</p>
      <p class="opacity-40 mb-18">Вы ничего не добавляли в закладки</p>
    </div>
    <TurnBackButton />
  </div>

  <div v-else>
    <div class="flex gap-5 items-center">
      <img
        src="/arrow-right.svg"
        alt="Back arrow"
        class="rotate-180 py-3 px-4 border rounded-xl border-slate-300 cursor-pointer hover:opacity-60 active:opacity-100"
        @click="$router.back()"
      />
      <h1 class="font-bold text-3xl">Мои закладки</h1>
    </div>
    <div>
      <CardList :items="favData" :onFavoritePage="true" />
    </div>
  </div>
</template>
