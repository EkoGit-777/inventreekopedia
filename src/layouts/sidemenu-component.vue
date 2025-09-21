<script setup lang="ts">
  import { onMounted } from 'vue'
  import sidemenuItem from '@/components/control/sidemenu-item.vue'

  onMounted(() => {})
</script>
<template>
  <div class="font-bold p-16 text-yellow text20">Inventreekopedia</div>
  <div class="flex-auto flex-col w-full h-full overflow-y-auto space-y-16 px-12 pb-24">
    <router-link
      :to="{ name: 'dashboard' }"
      title="Dashboard"
      class="menu flex"
      exact-active-class="active"
    >
      <div class="w-16 flex-none">
        <span class="i-fas-house inline-block w-16"></span>
      </div>
      <div class="w-full flex overflow-hidden xl:w-full text-white">Dashboard</div>
    </router-link>
    <sidemenu-item
      route-name="inventory"
      label="Inventory"
      :shrink="false"
      icon="i-fas-warehouse"
    />
  </div>
</template>
