import { useApi } from "@/functions/api"
import { usePageStore } from "@/stores/page"
import { useToastStore } from "@/stores/toast"
import { reactive, ref } from "vue"

export function useInventoryModel() {
  const api = useApi()
  const toast = useToastStore()
  const pageStore = usePageStore()
  const loading = ref(false)
  const errors = ref<string[]>([])
  const pagination = ref<PaginationType>()
  const inventories = ref<InventoryType[]>([])
  const inventory = ref<InventoryType>()
  
  const form = reactive({
    name: '',
    price: 0,
    quantity: 0,
    category: '',
  })

  const getData = async (params: object) => {
    loading.value = true
    try {
      const response = await api.GET<ApiCollection<InventoryType>>('products', params)
      inventories.value = response.data
      pagination.value = response.pagination
    } finally {
      loading.value = false
    }
  }
  const postData = async () => {
    loading.value = true
    try {
      inventory.value = await api.POST('inventory', form)
      toast.add('Proyek berhasil disimpan')
      resetForm()
      pageStore.resetSaveToLeave()
      return true
    } catch (error) {
      errors.value = api.formErrors(error)
      return false
    } finally {
      loading.value = false
    }
  }
  const putData = async () => {
    loading.value = true
    try {
      await api.PUT('inventory/' + inventory.value?.id, form)
      toast.add('Proyek berhasil diubah')
      pageStore.resetSaveToLeave()
      return true
    } catch (error) {
      errors.value = api.formErrors(error)
      return false
    } finally {
      loading.value = false
    }
  }

  const resetForm = (clean?: boolean) => {
    if(clean) inventory.value = undefined
    form.name = inventory.value?.name ?? ''
    form.price = inventory.value?.price ?? 0
    form.quantity = inventory.value?.quantity ?? 0
    form.name = inventory.value?.category ?? ''
  }

  return {
    loading,
    form,
    inventories,
    pagination,
    getData,
    postData,
    putData,
    resetForm
  }
}