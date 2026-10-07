// Notification state + localStorage persistence (module-level singleton).
// Nothing pushes notifications yet; call addNotification() once a source exists.
import { ref, computed } from 'vue'

const STORAGE_KEY = 'eduplus_student_notifications'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')
    return Array.isArray(saved) ? saved : []
  } catch (e) {
    console.error('Failed to parse saved notifications:', e)
    return []
  }
}

const notifications = ref(load())
let nextId = notifications.value.reduce((max, n) => Math.max(max, n.id), 0)

const unreadCount = computed(() => notifications.value.filter(n => !n.read).length)

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications.value))
  } catch (e) {
    console.error('Failed to save notifications:', e)
  }
}

function addNotification({ title, message = '' }) {
  const item = { id: ++nextId, title, message, read: false, createdAt: new Date().toISOString() }
  notifications.value.unshift(item)
  persist()
  return item.id
}

function markRead(id) {
  const item = notifications.value.find(n => n.id === id)
  if (!item || item.read) return
  item.read = true
  persist()
}

function markAllRead() {
  if (!unreadCount.value) return
  notifications.value.forEach(n => { n.read = true })
  persist()
}

function removeNotification(id) {
  notifications.value = notifications.value.filter(n => n.id !== id)
  persist()
}

function clearNotifications() {
  notifications.value = []
  persist()
}

export function useNotifications() {
  return {
    notifications, unreadCount,
    addNotification, markRead, markAllRead, removeNotification, clearNotifications
  }
}
