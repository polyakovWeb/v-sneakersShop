<script setup>
import { options } from '@/constants/constants'
import { reactive, ref, watch } from 'vue'

const emit = defineEmits(['updateItems'])

const selected = ref(options[0].value)
const search = ref('')

const queryParams = reactive({
  sortBy: selected,
  title: search.value,
})

watch(queryParams, () => emit('updateItems', queryParams))
</script>

<template>
  <div class="px-15">
    <div class="flex justify-between">
      <h2 class="font-bold text-2xl">Все кроссовки</h2>
      <div class="flex gap-4 items-end">
        <div class="flex flex-col">
          <p class="text-slate-400">Сортировка:</p>
          <select
            v-model="selected"
            id="sortBy"
            class="border-1 border-slate-300 rounded-lg p-2 cursor-pointer"
            placeholder="Сортировка..."
          >
            <option
              v-for="(option, index) in options"
              class="rounded-lg"
              :key="index"
              :value="option.value"
            >
              {{ option.desc }}
            </option>
          </select>
        </div>
        <label
          for="search-field"
          class="flex gap-2 items-center border-1 border-slate-300 rounded-lg relative"
        >
          <img class="size-4 absolute left-2" src="/search.svg" alt="Search" />
          <input
            v-model="queryParams.title"
            id="search-field"
            class="py-2 px-2 pl-8"
            type="search"
            placeholder="Поиск..."
          />
        </label>
      </div>
    </div>
  </div>
</template>
