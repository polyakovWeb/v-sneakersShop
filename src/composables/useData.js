import { sortByDefault } from '@/constants/constants'
import axios from 'axios'
import { ref } from 'vue'

export function useData() {
  const items = ref([])
  const favorites = ref([])
  const isCartOpened = ref(false)

  const updateItems = async (filters) => {
    const sortedItems = await getItems(filters)

    favorites.value.forEach((element) => {
      const modifedItem = sortedItems.find((item) => element.allItemsID === item.id)
      if (modifedItem) {
        modifedItem.isFavorite = true
        modifedItem.favoriteItemsID = element.favoriteItemsID
      }
    })
    items.value = sortedItems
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
      data = data.map((item) => ({ ...item, isFavorite: false, favoriteItemsID: null }))

      items.value = data
    } catch (error) {
      console.log(error)
    }
  }

  const toggleCartVisible = () => {
    isCartOpened.value = !isCartOpened.value
    document.body.style.overflow = isCartOpened.value ? 'hidden' : 'auto'
  }

  const getFavorites = async () => {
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
  }

  return {
    items,
    favorites,
    isCartOpened,
    updateItems,
    toggleFavoriteStatus,
    toggleCartVisible,
    getItems,
    getFavorites,
  }
}
