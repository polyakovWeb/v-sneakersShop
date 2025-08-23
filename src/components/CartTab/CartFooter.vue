<template>
  <div>
    <div class="flex items-end mb-4">
      <span>Итого:</span>
      <div class="flex-1 border-b border-slate-300 border-dashed"></div>
      <span class="font-bold">21 498 руб.</span>
    </div>
    <div class="flex items-end mb-6">
      <span>Налог 5%:</span>
      <div class="flex-1 border-b border-slate-300 border-dashed"></div>
      <span class="font-bold">1074 руб.</span>
    </div>
    <div class="flex relative">
      <button
        type="button"
        class="bg-lime-400 relative py-4 rounded-2xl text-white font-semibold flex-1 cursor-pointer hover:bg-lime-500 active:bg-lime-600"
      >
        Оформить заказ
      </button>
      <img class="absolute right-6 top-[22px]" src="/arrow-next.svg" alt="" />
    </div>
  </div>
</template>
