<script setup lang="ts">
  import { computed, ref } from 'vue'
  import { useRoute } from 'vue-router'
  import ContainerForm from '@/components/container/container-form.vue'
  import { useInventoryModel } from '@/models/inventory'

  const route = useRoute()
  const {
    loading,
    resetForm,
    postData: createInventory,
    putData: updateInventory,
  } = useInventoryModel()
  const modalFormRef = ref<InstanceType<typeof ContainerForm>>()
  const title = computed(() =>
    route.params.inventory_id ? 'Edit Inventory' : 'New Inventory',
  )

  const confirm = async () => {
    let status = false
    if (route.params.project_id) {
      status = await updateInventory()
    } else {
      status = await createInventory()
    }
    if (status) {
      modalFormRef.value?.closeForm()
    }
  }
</script>
<template>
  <container-form
    ref="modalFormRef"
    :title="title"
    :disabled-button="loading"
    @submit="confirm"
    @close="resetForm(true)"
  ></container-form>
</template>
