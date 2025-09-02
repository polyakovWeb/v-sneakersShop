<script setup>
import CardList from '@/components/CardList.vue'
import EmptyPage from '@/components/EmptyPage.vue'
import LoadingAnimation from '@/components/LoadingAnimation.vue'
import { getFavorites, getItems } from '@/services/fetchData.service'
import { onMounted, ref } from 'vue'

const favData = ref([])
const isLoading = ref(true)

onMounted(async () => {
  // получение всех товаров
  const allItems = await getItems()
  // получение избранных товаров
  const fullInfo = await getFavorites(allItems)
  // оставляем лишь избранные товары
  favData.value = fullInfo.filter((item) => item.isFavorite)
  isLoading.value = false
})
</script>

<template>
  <template v-if="isLoading">
    <div class="flex flex-col items-center justify-center h-screen">
      <LoadingAnimation :sizePx="80" />
    </div>
  </template>

  <template v-else>
    <EmptyPage
      v-if="favData.length <= 0"
      emojiImg="/emoji-1.png"
      title="Закладок нет :("
      comment="Вы ничего не добавляли в закладки"
    />

    <template v-else>
      <div class="flex gap-5 items-center">
        <img
          src="/arrow-right.svg"
          alt="Back arrow"
          class="rotate-180 py-3 px-4 border rounded-xl border-slate-300 cursor-pointer hover:opacity-60 active:opacity-100"
          @click="$router.push('/')"
        />
        <h1 class="font-bold text-3xl">Мои закладки</h1>
      </div>
      <div>
        <CardList :items="favData" :hideButtons="true" />
      </div>
    </template>
  </template>
</template>
