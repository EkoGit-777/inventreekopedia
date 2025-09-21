<script setup lang="ts">
  import Highcharts from 'highcharts'
  import { Chart } from 'highcharts-vue'
  import accessibility from 'highcharts/modules/accessibility'
  import exportingInit from 'highcharts/modules/exporting'

  exportingInit(Highcharts)
  accessibility(Highcharts)

  defineProps<{
    constructorType: 'stockChart' | 'chart' | 'mapChart'
    options: Highcharts.Options
  }>()
</script>

<template>
  <chart
    class="highchart"
    :options="options"
  />
</template>

<style>
  .highchart * {
    font-size: 1em !important;
  }
</style>
