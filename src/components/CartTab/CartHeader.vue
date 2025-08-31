<script setup>
const emit = defineEmits(['changeCartVisible', 'clearOrder'])
</script>

<template>
  <div class="flex items-center gap-5">
    <svg
      @click="
        () => {
          emit('changeCartVisible')
          emit('clearOrder')
        }
      "
      class="rotate-180 cursor-pointer opacity-30 hover:-translate-x-1 hover:opacity-100 transition"
      width="18"
      height="16"
      viewBox="0 0 16 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1 7H14.7143"
        stroke="black"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M8.71436 1L14.7144 7L8.71436 13"
        stroke="black"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
    <p class="font-bold text-2xl">Корзина</p>
  </div>
</template>
