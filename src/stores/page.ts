import { defineStore } from 'pinia'
import { useTextStore } from './text'

export const usePageStore = defineStore('Page', {
  state: () => ({
    showError403: false,
    showError404: false,
    saveToClose: true,
    focusContent: { id: '', ratio: 0 },
    showContent: '',
    scrollTriggered: false,
    pageContainerRef: <HTMLElement|null>null,
    locationX: 0,
    locationY: 0,
    scrollPosition: 0,
    backFunction: () => {},
    fontSize: '4px',
    fontSizeKey: 'font-size'
  }),
  actions: {
    getDefaultAvatar(){
      return location.origin + '/user-icon.png'
    },
    setFocusContent(ratio: number, id: string) {
      this.focusContent.id = id
      this.focusContent.ratio = ratio
    },
    setShowContent(id: string) {
      this.showContent = id
    },
    resetSaveToLeave() {
      this.saveToClose = true
    },
    checkSaveToLeave(): boolean {
      const textStore = useTextStore()
      if (!this.saveToClose) {
        const answer = window.confirm(textStore.prompCloseModalForm)
        return answer
      }
      return true
    },
    resetErrorState() {
      this.showError403 = false
      this.showError404 = false
    },
    showNotFoundError() {
      this.showError404 = true
    },
    showForbiddenError() {
      this.showError403 = true
    },
    preventNav(event: Event) {
      if (this.saveToClose) {
        return
      } else {
        event.preventDefault()
      }
    },
    setPageContainer(ref: HTMLElement|undefined){
      if(ref) this.pageContainerRef = ref
    },
    backTrigger(back: () => void){
      this.backFunction = back
    },
    scrollToTop(){
      if(this.pageContainerRef) this.pageContainerRef.scrollTo(0, 0)
    },
    scrollToBottom(){
      if(this.pageContainerRef) this.pageContainerRef.scrollTo(0, this.pageContainerRef.scrollHeight)
    },
    setScrollPosition(val: number){
      this.scrollPosition = val
    },
    clickSolution(e: Event){
      if (e) {
        const rect = (e.target as HTMLElement).getBoundingClientRect()
        this.locationX = rect.left + 20
        this.locationY = rect.top
      }
    },
    initFontSize() {
      this.fontSize = localStorage.getItem(this.fontSizeKey) ?? '4px'
    },
    setFontSize(val: string){
      this.fontSize = val
      localStorage.setItem(this.fontSizeKey, val)
    }
  },
})
