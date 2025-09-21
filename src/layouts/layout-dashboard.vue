<script setup lang="ts">
  import { useRoute } from 'vue-router'
  import sidemenuComponent from './sidemenu-component.vue'

  const route = useRoute()
</script>
<template>
  <div class="h-dvh w-full overflow-auto">
    <div class="h-dvh w-full flex divide-x overflow-auto">
      <div
        class="hidden flex-none flex-col sm:flex sm:w-240 md:w-300 lg:w-360 bg-primary-700 h-full relative"
      >
        <sidemenuComponent></sidemenuComponent>
      </div>
      <div class="flex flex-col w-full bg-primary-50 h-dvh overflow-auto">
        <div class="p-24 text-32 font-bold">{{ route.meta.title }}</div>
        <div class="px-24 pb-18">
          <router-view :key="$route.fullPath" />
        </div>
      </div>
    </div>
  </div>
</template>
