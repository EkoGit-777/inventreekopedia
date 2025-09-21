<script setup lang="ts">
  import { onMounted, ref } from 'vue'
  import { useDahsboard } from '@/models/dashboard'

  const { getTopProducts } = useDahsboard()
  const topProducts = ref<string[]>([])

  onMounted(async () => {
    topProducts.value = await getTopProducts()
  })
</script>
<template>
  <div class="h-full space-y-24">
    <div class="rounded-8 divide-y divide-yellow-900 border border-yellow-900">
      <div class="p-12 bg-yellow font-medium overflow-hidden">Top 10 Product</div>
      <div class="px-12 py-6 divide-y divide-yellow-700">
        <div
          v-for="item in topProducts"
          :key="item"
          class="py-6"
        >
          {{ item }}
        </div>
      </div>
    </div>
  </div>
</template>
