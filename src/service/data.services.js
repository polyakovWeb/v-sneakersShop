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
    data = data.map((item) => ({ ...item, isFavorite: false, favoriteItemsID: null }))

    return data
  } catch (error) {
    console.log(error)
  }
}
