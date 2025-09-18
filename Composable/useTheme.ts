import { ref } from 'vue'

const isDark = ref(false)

export function useTheme() {
  function toggleTheme() {
    isDark.value = !isDark.value
    if (typeof window !== 'undefined') {
      if (isDark.value) document.documentElement.classList.add('dark')
      else document.documentElement.classList.remove('dark')
    }
  }

  // initial theme
  if (typeof window !== 'undefined') updateHtmlClass()

  function updateHtmlClass() {
    if (isDark.value) document.documentElement.classList.add('dark')
    else document.documentElement.classList.remove('dark')
  }

  return { isDark, toggleTheme }
}
