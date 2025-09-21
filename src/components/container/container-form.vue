<script setup lang="ts">
  import { useDropZone } from '@vueuse/core'
  import { ref } from 'vue'
  import buttonComponent from '@/components/control/button-index.vue'
  import ModalApp from '@/components/modal/modal-app.vue'
  import { usePageStore } from '@/stores/page'

  const props = defineProps<{
    title?: string
    disabledButton: boolean
    disableConfirmButton?: boolean
    small?: boolean
    medium?: boolean
  }>()
  const emit = defineEmits<{
    (e: 'submit'): void
    (e: 'opened'): void
    (e: 'close'): void
    (e: 'upload', data: FileList | File[]): void
  }>()
  const pageStore = usePageStore()
  const modalFormRef = ref<InstanceType<typeof ModalApp>>()
  const dropZoneRef = ref<HTMLDivElement>()

  const openForm = () => {
    modalFormRef.value?.open()
  }
  const afterOpen = () => {
    pageStore.resetSaveToLeave()
    emit('opened')
  }
  const attemptCancel = () => {
    const check = pageStore.checkSaveToLeave()
    if (check) {
      pageStore.resetSaveToLeave()
      modalFormRef.value?.close()
    }
  }
  const closeForm = () => {
    modalFormRef.value?.close()
  }
  const uploadFile = (files: FileList | File[]) => {
    emit('upload', files)
  }
  const onDrop = (files: File[] | null) => {
    if (files && props.hasAttachment) {
      uploadFile(files)
    }
  }
  const { isOverDropZone } = useDropZone(dropZoneRef, {
    onDrop,
    // specify the types of data to be received.
    // dataTypes: ['image/jpeg', 'image/png', 'image/jpg'],
  })
  // drop zone on body
  const { isOverDropZone: isOverLayoutDropZone } = useDropZone(
    document.querySelector('html'),
    {
      onDrop: () => {},
    },
  )
  defineExpose({ openForm, closeForm })
</script>
<template>
  <modal-app
    ref="modalFormRef"
    :need-confirmation="true"
    :small="small"
    :medium="medium"
    @opened="afterOpen"
    @closed="emit('close')"
  >
    <div
      ref="dropZoneRef"
      class="relative h-full w-full flex flex-col overflow-y-auto rounded-8"
    >
      <template v-if="title">
        <div class="title-form truncate">
          {{ title }}
        </div>
      </template>
      <form
        class="flex flex-col overflow-y-auto p-16 space-y-16 lg:px-24"
        @submit.prevent="emit('submit')"
      >
        <slot></slot>
        <hr class="hidden border border-primary lg:block" />
        <div class="flex justify-between">
          <div class="text10 flex space-x-8">
            <button-component
              class="button-secondary w-60 lg:w-72"
              :disabled="disabledButton"
              @click="attemptCancel"
            >
              Cancel
            </button-component>
            <slot name="confirmButton">
              <button-component
                class="button-primary"
                :disabled="disabledButton || disableConfirmButton"
                type="submit"
              >
                Submit
              </button-component>
            </slot>
          </div>
        </div>
      </form>
    </div>
  </modal-app>
</template>
