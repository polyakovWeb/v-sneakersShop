<script setup>
import { onMounted, provide, ref } from 'vue'
import ShopHeader from './components/ShopHeader.vue'
import CartTab from './components/CartTab/CartTab.vue'
import { RouterView } from 'vue-router'
import { getFavorites, getItems } from './services/fetchData.service'
import { cartSum, getCartFromLocalStorage, setCartItems } from './services/cart.service'
// ----------------- ПРИЛОЖЕНИЕ -----------------
// Реактивное состояние в главном компоненте приложения
const items = ref([])
// const favorites = ref([]) - не нужен, т.к. мутируется состояние всех товаров
const cart = ref([])

// ----------------- КОРЗИНА -----------------
// Реактивный флаг состояния корзины (открыта/закрыта)
const isCartOpened = ref(false)
// Функции корзины
const deleteFromCart = (item) => {
  // удалить из корзины (filter)
  cart.value.splice(cart.value.indexOf(item), 1)
  // сменить статус item (isAdded)
  item.isAddedToCart = false
  setCartItems(cart)
}
const addToCart = (item) => {
  cart.value.push(item)
  item.isAddedToCart = true
}
const toggleCartVisible = () => {
  isCartOpened.value = !isCartOpened.value
  document.body.style.overflow = isCartOpened.value ? 'hidden' : 'auto'
}
const cartButtonAction = (item) => {
  if (item.isAddedToCart) {
    deleteFromCart(item)
  } else {
    addToCart(item)
  }
  setCartItems(cart)
}
// -----------------

// При монтировании получаем информацию о:
// -товарах
// -товары, добавленные в избранное и
// -товары, добавленные в корзину
onMounted(async () => {
  // Получаем данные товаров и обновляем информацию об избранных товарах
  const data = await getItems()
  items.value = await getFavorites(data)
  // Вытаскиваем корзину товаров из Local Storage
  const savedCartItems = getCartFromLocalStorage() || []
  // Сопоставляем информацию из Local Storage с полученными данными товаров и обновляем состояние корзины
  cart.value = savedCartItems.map((savedItem) => {
    const findItem = items.value.find((i) => i.id === savedItem.id)
    findItem.isAddedToCart = true
    return findItem
  })
})

provide('data', { itemsData: items })
provide('cart', { cartButtonAction, deleteFromCart })
</script>

<template>
  <CartTab
    v-if="isCartOpened"
    :cart="cart"
    :totalSum="cartSum(cart).total"
    :procentSum="cartSum(cart).procentSum"
    @changeCartVisible="toggleCartVisible"
  />
  <div class="w-4/5 m-auto bg-white rounded-xl my-21 shadow-xl">
    <ShopHeader :totalSum="cartSum(cart).total" @changeCartVisible="toggleCartVisible" />
    <div class="px-15">
      <RouterView />
    </div>
  </div>
</template>
