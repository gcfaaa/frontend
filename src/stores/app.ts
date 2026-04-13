import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

/**
 * 全局应用状态（setup 写法）
 */
export const useAppStore = defineStore('app', () => {
  const appTitle = ref(import.meta.env.VITE_APP_TITLE)
  const appEnv = ref(import.meta.env.VITE_APP_ENV)
  const apiBase = ref(import.meta.env.VITE_API_BASE_URL)

  const displayTitle = computed(() => `${appTitle.value} · ${appEnv.value}`)

  function setTitle(title: string) {
    appTitle.value = title
    document.title = title
  }

  return {
    appTitle,
    appEnv,
    apiBase,
    displayTitle,
    setTitle,
  }
})
