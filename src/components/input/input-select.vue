<script setup lang="ts">
  import { computed } from 'vue'
  import { useRoute, useRouter } from 'vue-router'

  const router = useRouter()
  const route = useRoute()
  const props = defineProps<{
    modelValue: number | null | undefined
    list: OptionSelectType[]
    queryName: string
    asQuery?: boolean
    disabledValue?: number
    hideArrow?: boolean
    disabled?: boolean
  }>()
  const emit = defineEmits<{
    (e: 'update:modelValue', data: number | null): void
    (e: 'updated', data: number | null): void
  }>()
  const selectedValue = computed({
    set(newValue) {
      emit('update:modelValue', newValue ? Number(newValue) : null)
      if (props.asQuery) {
        router.push({
          ...route,
          query: {
            ...route.query,
            [props.queryName]: newValue ? String(newValue) : undefined,
          },
        })
      }
      emit('updated', newValue ? Number(newValue) : null)
    },
    get() {
      return props.modelValue
    },
  })
  const resetValue = () => {
    selectedValue.value = null
  }
  defineExpose({ resetValue })
</script>
<template>
  <select
    v-model="selectedValue"
    :class="{ 'appearance-none': hideArrow }"
    class="focus:outline-none focus:ring-2"
    :disabled="disabled"
  >
    <template
      v-for="item in list"
      :key="item.id"
    >
      <option
        :disabled="disabledValue ? disabledValue == item.id : item.disabled"
        :value="item.id"
        class="text-gray-950 disabled:text-gray-200"
        :hidden="item.hidden"
      >
        {{ item.name }}
      </option>
    </template>
  </select>
</template>
<!-- <style lang="postcss" scoped>
  option[disabled] {
    display: none;
  }
</style> -->
