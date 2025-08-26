<script setup>
import { ref } from 'vue'
import CartFooter from './CartFooter.vue'
import CartHeader from './CartHeader.vue'
import CartList from './CartList/CartList.vue'
import { useData } from '@/composables/useData'
import OrderStatus from '../OrderStatus.vue'

const { cart, totalSum, procentSum } = defineProps({
  cart: Array,
  toggleCartVisible: Function,
  deleteFromCart: Function,
  totalSum: Number,
  procentSum: Number,
})

const orderId = ref(null)
const { sendOrder } = useData()

const sendingOrder = async () => {
  orderId.value = await sendOrder(cart, totalSum, procentSum)
}

const clearOrder = () => (orderId.value = null)
</script>

<template>
  <div
    class="fixed top-0 left-0 z-1 w-full h-full bg-black opacity-70"
    @click="toggleCartVisible"
  ></div>

  <div
    class="cart bg-white fixed right-0 top-0 w-2/5 h-full z-2 p-8 pr-5 pb-2 overflow-auto flex flex-col"
    v-auto-animate
  >
    <CartHeader :toggle-cart-visible :clearOrder />
    <div v-if="cart.length > 0" class="flex flex-col h-full">
      <CartList :deleteFromCart="deleteFromCart" :cart="cart" />
      <CartFooter
        class="mt-auto"
        :totalSum="totalSum"
        :procentSum="procentSum"
        :cart="cart"
        :sendingOrder="sendingOrder"
      />
    </div>
    <div v-else class="flex mt-auto mb-auto justify-center">
      <OrderStatus
        v-auto-animate
        v-if="orderId !== null"
        title="Заказ оформлен!"
        :info="`Ваш заказ #${orderId} скоро будет передан курьерской доставке`"
        imgUrl="/order-success-icon.png"
      />
      <OrderStatus
        v-else
        title="Корзина пустая"
        info="Добавьте хотя бы одну пару кроссовок, чтобы сделать заказ."
        imgUrl="/package-icon.png"
      />
    </div>
  </div>
</template>

<style scoped>
.cart {
  scrollbar-gutter: stable;
}
</style>
