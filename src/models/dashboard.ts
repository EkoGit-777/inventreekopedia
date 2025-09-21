import { useApi } from "@/functions/api"
import { ref } from "vue"

export function useDahsboard() {
  const api = useApi()
  const loading = ref(false)

  const getTopProducts = async () => {loading.value = true
    try {
      const response = await api.GET<string[]>('dashboard/popular-products')
      return response
    } finally {
      loading.value = false
    }
  }

  return {
    getTopProducts
  }
}