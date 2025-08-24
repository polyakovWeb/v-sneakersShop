<script setup>
defineProps({ toggleCartVisible: Function, totalSum: Number })
</script>

<template>
  <header class="flex justify-between p-[35px] items-center border-b-1 border-slate-300 mb-11">
    <div class="flex gap-4 items-center">
      <img class="size-10" src="/logo.png" alt="Logo" />
      <div>
        <h1 class="font-bold uppercase text-xl">V-SneakersShop</h1>
        <p class="text-slate-500">Магазин лучших кроссовок</p>
      </div>
    </div>
    <nav>
      <ul class="flex gap-8">
        <li
          class="flex gap-2 cursor-pointer hover:translate-y-1 transition"
          @click="toggleCartVisible"
        >
          <img src="/cart.svg" alt="Cart" />
          <span>{{ totalSum }} руб.</span>
        </li>
        <li class="flex gap-2 cursor-pointer hover:translate-y-1 transition">
          <img src="/heart.svg" alt="Favorites" />
          <span>Закладки</span>
        </li>
        <li class="flex gap-2 cursor-pointer hover:translate-y-1 transition">
          <img src="/profile.svg" alt="Profile" />
          <span>Профиль</span>
        </li>
      </ul>
    </nav>
  </header>
</template>
