<script setup lang="ts">
  import { nextTick, ref } from 'vue'
  import { usePageStore } from '@/stores/page'

  interface Props {
    canClickOutside?: boolean
    needConfirmation?: boolean
    small?: boolean
    medium?: boolean
  }
  const props = withDefaults(defineProps<Props>(), {
    canClickOutside: true,
    needConfirmation: false,
  })
  const emit = defineEmits<{
    (e: 'opened'): void
    (e: 'closed'): void
    (e: 'canceled'): void
    (e: 'clickOutside'): void
  }>()

  const pageStore = usePageStore()
  const display = ref(false)
  const dim = ref(false)

  const open = () => {
    dim.value = true
    nextTick(() => {
      display.value = true
    })
  }
  const close = () => {
    display.value = false
  }
  const afterLeave = () => {
    dim.value = false
    emit('closed')
  }
  const clickOutside = () => {
    if (props.canClickOutside) {
      let mayClose = true
      if (props.needConfirmation) {
        mayClose = pageStore.checkSaveToLeave()
      }
      if (mayClose) {
        emit('canceled')
        close()
      }
    } else {
      emit('clickOutside')
    }
  }
  defineExpose({ open, close })
</script>

<template>
  <teleport to="body">
    <div
      v-if="dim"
      class="fixed bottom-0 z-100 h-full w-full flex items-end justify-center pt-64 lg:inset-0 lg:items-center lg:py-96"
    >
      <div
        class="modal-background fixed inset-0"
        @click="clickOutside"
      ></div>

      <transition
        name="modal"
        @after-leave="afterLeave"
        @after-enter="emit('opened')"
      >
        <div
          v-if="display"
          :class="{
            'lg:max-w-640': medium,
            'lg:max-w-420': small,
            'lg:max-w-1024': !(small || medium),
          }"
          class="z-10 h-fit max-h-full w-full flex flex-col overflow-y-auto bg-white lg:rounded-8"
        >
          <slot></slot>
        </div>
      </transition>
    </div>
  </teleport>
</template>

<style lang="postcss" scoped>
  .modal-enter-active,
  .modal-leave-active {
    transition:
      opacity 0.3s ease,
      margin-top 0.3s ease;
  }
  .modal-enter-from,
  .modal-leave-to {
    margin-top: -50px;
    opacity: 0;
  }
</style>
