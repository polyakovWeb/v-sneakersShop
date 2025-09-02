<script setup>
import EmptyPage from '@/components/EmptyPage.vue'
import LoadingAnimation from '@/components/LoadingAnimation.vue'
import OrderList from '@/components/OrderList.vue'
import { getOrders } from '@/services/fetchData.service'
import { onMounted, ref } from 'vue'

const orders = ref([])
const isLoading = ref(true)

onMounted(async () => {
  // получение всех заказов
  orders.value = await getOrders()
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
      v-if="orders.length <= 0"
      emojiImg="/emoji-2.png"
      title="У вас нет заказов"
      comment="Быстро оформляй хотя бы один заказ!"
    />

    <template v-else>
      <div class="flex gap-5 items-center mb-8">
        <img
          src="/arrow-right.svg"
          alt="Back arrow"
          class="rotate-180 py-3 px-4 border rounded-xl border-slate-300 cursor-pointer hover:opacity-60 active:opacity-100"
          @click="$router.push('/')"
        />
        <h1 class="font-bold text-3xl">Мои заказы</h1>
      </div>
      <div class="pb-10" v-for="(order, index) in orders" :key="index">
        <div
          class="py-8 px-7 border rounded-2xl border-slate-300 hover:border-slate-500 inline-flex relative mb-8"
        >
          <p class="absolute -top-3.5 left-5 bg-white">
            Сумма покупки: {{ order.totalPrice }} руб.
          </p>
          <OrderList class="inline-flex" :items="order.items" :hideButtons="true" />
          <p class="absolute -bottom-2.5 right-3 bg-white">
            от {{ new Date(order.dateCreatingOrder).toLocaleDateString() }}
          </p>
        </div>
      </div>
    </template>
  </template>
</template>
