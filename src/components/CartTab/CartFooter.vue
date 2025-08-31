<script setup>
import { procent } from '@/constants/constants'

defineProps({
  totalSum: Number,
  procentSum: Number,
  cart: Array,
})

const emit = defineEmits(['sendingOrder'])
</script>

<template>
  <div>
    <div class="flex items-end mb-4">
      <span>Итого:</span>
      <div class="flex-1 border-b border-slate-300 border-dashed"></div>
      <span class="font-bold">{{ totalSum }} руб.</span>
    </div>
    <div class="flex items-end mb-6">
      <span>Налог {{ procent }}%:</span>
      <div class="flex-1 border-b border-slate-300 border-dashed"></div>
      <span class="font-bold">{{ procentSum }} руб.</span>
    </div>
    <div class="flex relative">
      <button
        :disabled="cart.length <= 0"
        type="button"
        class="bg-lime-400 relative py-4 rounded-2xl text-white font-semibold flex-1 cursor-pointer hover:bg-lime-500 active:bg-lime-600 disabled:bg-slate-600 disabled:cursor-not-allowed"
        @click="emit('sendingOrder')"
      >
        Оформить заказ
      </button>
      <img class="absolute right-6 top-[22px]" src="/arrow-next.svg" alt="" />
    </div>
  </div>
</template>
