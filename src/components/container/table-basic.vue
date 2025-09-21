<script setup lang="ts">
  import { computed } from 'vue'

  const props = withDefaults(
    defineProps<{
      loading?: boolean
      numbering?: boolean
      withMenu?: boolean
      headers: string[]
    }>(),
    {
      numbering: true,
      withMenu: true,
    },
  )

  const headerLength = computed(
    () => props.headers.length + (props.withMenu ? 1 : 0) + (props.numbering ? 1 : 0),
  )
</script>
<template>
  <table class="table-basic">
    <tr>
      <th
        v-if="numbering"
        class="w-40 w-px text-right"
        >#</th
      >
      <th
        v-for="(header, index) in headers"
        :key="index"
      >
        <slot
          :index="index"
          :name="'head' + index"
          >{{ header }}</slot
        >
      </th>
      <th
        v-if="withMenu"
        class="w-32"
      ></th>
    </tr>
    <template v-if="loading">
      <tr
        v-for="i in 5"
        :key="i"
      >
        <td :colspan="headerLength">
          <div class="loading h-24"></div>
        </td>
      </tr>
    </template>
    <template v-else>
      <slot></slot>
    </template>
  </table>
</template>
