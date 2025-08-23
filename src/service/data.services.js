import { sortByDefault } from '@/constants/constants'
import axios from 'axios'

export async function getItems(filters = { sortBy: sortByDefault }) {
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
