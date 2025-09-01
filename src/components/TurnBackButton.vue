<script setup></script>
<template>
  <div class="relative" @click="$router.back()">
    <button
      class="bg-lime-400 p-4 px-12 pl-15 rounded-2xl text-white font-semibold flex-1 cursor-pointer hover:bg-lime-500 active:bg-lime-600 disabled:bg-slate-600 disabled:cursor-not-allowed"
    >
      Вернуться назад
    </button>
    <img
      src="/arrow-next.svg"
      alt="Back arrow"
      class="absolute top-2/5 left-6 rotate-180"
      @click="histor"
    />
  </div>
</template>
