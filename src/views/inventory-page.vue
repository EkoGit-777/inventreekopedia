<script setup lang="ts">
  import { computed, onMounted } from 'vue'
  import { useRoute } from 'vue-router'
  import tableBasic from '@/components/container/table-basic.vue'
  import PaginationControl from '@/components/control/pagination-control.vue'
  import { useNumberFormatter } from '@/functions/number'
  import { useInventoryModel } from '@/models/inventory'

  const { loading, inventories, pagination, getData } = useInventoryModel()
  const route = useRoute()
  const fmt = useNumberFormatter()

  const apiParams = computed(() => {
    return {
      search: route.query.search,
      page: route.query.page,
    }
  })

  onMounted(() => {
    getData(apiParams.value)
  })
</script>
<template>
  <div class="flex flex-col w-full">
    <table-basic
      :loading="loading"
      :headers="['Name', 'Price', 'Stock', 'Category']"
      :with-menu="false"
    >
      <template v-if="inventories.length > 0">
        <tr
          v-for="(inventory, index) in inventories"
          :key="inventory.id"
        >
          <td class="text14 w-px text-right">
            {{
              fmt.number(
                index + (pagination ? (pagination.page - 1) * pagination.limit + 1 : 1),
              )
            }}.
          </td>
          <td>{{ inventory.name }}</td>
          <td>Rp {{ fmt.price(inventory.price) }}</td>
          <td>{{ fmt.number(inventory.quantity) }}</td>
          <td>{{ inventory.category }}</td>
        </tr>
      </template>
    </table-basic>

    <div class="flex justify-end">
      <pagination-control
        v-if="pagination"
        :meta="pagination"
      />
    </div>
  </div>
</template>
