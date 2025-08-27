import { procent, sortByDefault } from '@/constants/constants'
import axios from 'axios'
import { ref } from 'vue'

export function useData() {
  const items = ref([])
  const favorites = ref([])
  const cart = ref([])
  const isCartOpened = ref(false)

  const getItems = async (filters = { sortBy: sortByDefault }) => {
    try {
      const params = {
        sortBy: filters.sortBy,
      }

      if (filters.title) {
        params.title = `*${filters.title}*`
      }

      let { data } = await axios.get(`${import.meta.env.VITE_API_URL}/items`, { params })
      // добавляем дополнительные свойства товара для удобства при фильтрации/сортировке
      data = data.map((dataItem) => ({
        ...dataItem,
        isFavorite: false,
        favoriteItemsID: null,
        isAddedToCart: false,
      }))

      items.value = data
      return data
    } catch (error) {
      console.log(error)
    }
  }

  const getFavorites = async () => {
    try {
      const { data: favItems } = await axios.get(`${import.meta.env.VITE_API_URL}/favorites`)
      favorites.value = favItems

      const newItemsArr = items.value.map((oldItem) => {
        const favItem = favItems.find((newItem) => oldItem.id === newItem.allItemsID)

        if (favItem) {
          return { ...oldItem, isFavorite: true, favoriteItemsID: favItem.favoriteItemsID }
        }

        return { ...oldItem, isFavorite: false, favoriteItemsID: null }
      })
      items.value = newItemsArr
    } catch (error) {
      console.log(error)
    }
  }

  const updateItems = async (filters) => {
    try {
      const sortedItems = await getItems(filters)

      favorites.value.forEach((element) => {
        const modifedItem = sortedItems.find((item) => element.allItemsID === item.id)
        if (modifedItem) {
          modifedItem.isFavorite = true
          modifedItem.favoriteItemsID = element.favoriteItemsID
        }
      })
      items.value = sortedItems
    } catch (error) {
      console.log(error)
    }
  }

  const toggleFavoriteStatus = async (oldItem) => {
    try {
      // Если предмет находится в избранном, его нужно удалить, сменить статус
      if (oldItem.isFavorite) {
        await axios.delete(`${import.meta.env.VITE_API_URL}/favorites/${oldItem.favoriteItemsID}`)
        oldItem.isFavorite = false
        oldItem.favoriteItemsID = null
        // фильтруем имеющийся массив от удалённого элемента, чтобы не дублировать запрос
        favorites.value = favorites.value.filter((item) => item.allItemsID != oldItem.id)
      } else {
        // иначе - товар не в избранном, его необходимо добавить
        const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/favorites`, {
          allItemsID: oldItem.id,
        })
        oldItem.isFavorite = true
        oldItem.favoriteItemsID = data.favoriteItemsID
        // добавляем новый элемент в имеющийся массив, чтобы также не дублировать запрос
        favorites.value.push({
          allItemsID: oldItem.id,
          favoriteItemsID: data.favoriteItemsID,
        })
      }
    } catch (error) {
      console.log(error)
    }
  }

  const toggleCartVisible = () => {
    isCartOpened.value = !isCartOpened.value
    document.body.style.overflow = isCartOpened.value ? 'hidden' : 'auto'
  }

  const addToCart = (item) => {
    cart.value.push(item)
    item.isAddedToCart = true
  }

  const deleteFromCart = (item) => {
    // удалить из корзины (filter)
    cart.value.splice(cart.value.indexOf(item), 1)
    // сменить статус item (isAdded)
    item.isAddedToCart = false
    setCartItems()
  }

  const cartButtonAction = (item) => {
    if (item.isAddedToCart) {
      deleteFromCart(item)
    } else {
      addToCart(item)
    }
    setCartItems()
  }

  const getCartItems = () => JSON.parse(localStorage.getItem('cartItems'))

  const setCartItems = () => localStorage.setItem('cartItems', JSON.stringify(cart.value))

  const cartSum = (arr) => {
    const total = Math.round(
      arr.reduce((sum, currItem) => sum + currItem.price, 0) * ((100 + procent) / 100),
    )
    const procentSum = Math.round((total * procent) / (100 + procent))
    return { total, procentSum }
  }

  const sendOrder = async (cart, totalPrice, procentPrice) => {
    try {
      const orderInfo = {
        items: [...cart],
        dateCreatingOrder: new Date(),
        totalPrice,
        procentPrice,
      }
      const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/orders`, orderInfo)
      for (const item of cart) {
        if (item.isAddedToCart) item.isAddedToCart = false
      }
      return data.orderId
    } catch (error) {
      console.log(error)
    } finally {
      cart.splice(0, cart.length)
    }
  }

  return {
    items,
    favorites,
    isCartOpened,
    cart,
    updateItems,
    toggleFavoriteStatus,
    toggleCartVisible,
    getItems,
    getFavorites,
    deleteFromCart,
    cartButtonAction,
    cartSum,
    sendOrder,
    getCartItems,
  }
}
