import { sortByDefault } from '@/constants/constants'
import axios from 'axios'

export const getItems = async (filters = { sortBy: sortByDefault }) => {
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

    return data
  } catch (error) {
    console.log(error)
  }
}

export const getFavorites = async (itemsState) => {
  try {
    // Получение избранных товаров пользователя
    const { data: favItems } = await axios.get(`${import.meta.env.VITE_API_URL}/favorites`)

    const updatedItems = itemsState.map((oldItem) => {
      const favItem = favItems.find((newItem) => oldItem.id === newItem.allItemsID)

      // Если товар находится в избранном, возвращаем обновлённую информацию
      if (favItem) {
        return { ...oldItem, isFavorite: true, favoriteItemsID: favItem.favoriteItemsID }
      }

      return oldItem
    })

    // Возвращать значение необязательно, т.к. мутируется переданное состояние с товарами
    return updatedItems
  } catch (error) {
    console.log(error)
  }
}

export const getOrders = async () => {
  try {
    const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/orders`)
    console.log(data)
    return data
  } catch (error) {
    console.log(error)
  }
}

export const updateItems = async (filters) => {
  try {
    const newItems = await getItems(filters)
    const filtredItems = await getFavorites(newItems)

    return filtredItems
  } catch (error) {
    console.log(error)
  }
}

export const sendOrder = async (cart, totalPrice, procentPrice) => {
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

export const toggleFavoriteStatus = async (oldItem) => {
  try {
    // Если предмет находится в избранном, его нужно удалить, сменить статус
    if (oldItem.isFavorite) {
      await axios.delete(`${import.meta.env.VITE_API_URL}/favorites/${oldItem.favoriteItemsID}`)
      oldItem.isFavorite = false
      oldItem.favoriteItemsID = null
    } else {
      // иначе - товар не в избранном, его необходимо добавить
      const { data } = await axios.post(`${import.meta.env.VITE_API_URL}/favorites`, {
        allItemsID: oldItem.id,
      })
      oldItem.isFavorite = true
      oldItem.favoriteItemsID = data.favoriteItemsID
    }
  } catch (error) {
    console.log(error)
  }
}
