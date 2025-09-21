<script setup lang="ts">
  import { type LocationQueryRaw } from 'vue-router'

  defineProps<{
    routeName: string
    routeQuery?: LocationQueryRaw
    label: string
    icon: string
  }>()
</script>
<template>
  <router-link
    :to="{ name: routeName, query: routeQuery }"
    class="menu flex"
    active-class="active"
    :title="label"
  >
    <div class="w-16 flex-none">
      <span
        class="inline-block"
        :class="icon"
      ></span>
    </div>
    <div class="w-full flex overflow-hidden xl:w-full">
      <div class="w-full whitespace-nowrap">{{ label }}</div>
      <slot></slot>
    </div>
  </router-link>
</template>
