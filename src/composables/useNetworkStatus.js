// Live connection label for the header badge, e.g. "4G | 10+ Mbps".
// Uses the Network Information API where the browser has it, otherwise the fallback text.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

export function useNetworkStatus(fallback = '') {
  const connection = navigator.connection
  const online = ref(navigator.onLine)
  const effectiveType = ref(connection?.effectiveType || '')
  const downlink = ref(connection?.downlink ?? null)

  const label = computed(() => {
    if (!online.value) return 'Offline'
    if (!effectiveType.value || downlink.value === null) return fallback
    // Browsers cap the reported downlink at 10 Mbps
    const speed = downlink.value >= 10 ? '10+' : downlink.value
    return `${effectiveType.value.toUpperCase()} | ${speed} Mbps`
  })

  function refresh() {
    online.value = navigator.onLine
    effectiveType.value = connection?.effectiveType || ''
    downlink.value = connection?.downlink ?? null
  }

  onMounted(() => {
    window.addEventListener('online', refresh)
    window.addEventListener('offline', refresh)
    connection?.addEventListener('change', refresh)
  })

  onBeforeUnmount(() => {
    window.removeEventListener('online', refresh)
    window.removeEventListener('offline', refresh)
    connection?.removeEventListener('change', refresh)
  })

  return { online, label }
}
