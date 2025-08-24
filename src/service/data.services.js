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

    const { data } = await axios.get(`${import.meta.env.VITE_API_URL}/items`, { params })

    return data
  } catch (error) {
    console.log(error)
  }
}

export const toggleFavoriteStatus = async (oldItem) => {
  console.log(oldItem.id)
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
