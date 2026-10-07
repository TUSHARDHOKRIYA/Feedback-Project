<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import AppIcon from './AppIcon.vue'
import { STUDENT_PROFILE as profile } from '../data/studentData.js'
import { useFeedbackStore } from '../composables/useFeedbackStore.js'
import { useNotifications } from '../composables/useNotifications.js'
import { useNetworkStatus } from '../composables/useNetworkStatus.js'

const { saveState } = useFeedbackStore()
const { notifications, unreadCount, markRead, markAllRead } = useNotifications()
const { online, label: networkLabel } = useNetworkStatus(profile.networkSpeed)

// Which header menu is open: 'notifications' | 'help' | 'profile' | null.
// Only notifications renders a panel for now; help and profile are wired and ready for one.
const activeMenu = ref(null)
const menuArea = ref(null)

const toggleMenu = name => { activeMenu.value = activeMenu.value === name ? null : name }
const closeMenu = () => { activeMenu.value = null }

const onDocumentClick = e => { if (!menuArea.value?.contains(e.target)) closeMenu() }
const onKeydown = e => { if (e.key === 'Escape') closeMenu() }

onMounted(() => {
  document.addEventListener('click', onDocumentClick)
  document.addEventListener('keydown', onKeydown)
})
onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick)
  document.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <header>
    <div class="top-nav">
      <!-- Section 1: Logo -->
      <div class="university-brand">
        <img class="brand-logo" src="/logo.png" :alt="`${profile.university} logo`" width="36" height="36" />
        <div class="university-name">{{ profile.university }}</div>
      </div>

      <div ref="menuArea" class="header-right-meta">
        <!-- Section 2: Network status -->
        <span class="network-badge" :class="{ offline: !online }">{{ networkLabel }}</span>

        <!-- Section 3: Notifications -->
        <div class="nav-menu-anchor">
          <button
            type="button"
            class="nav-icon-btn"
            aria-label="Notifications"
            :aria-expanded="activeMenu === 'notifications'"
            @click="toggleMenu('notifications')"
          >
            <AppIcon name="bell" :size="16" />
            <span v-if="unreadCount" class="nav-unread-count">{{ unreadCount }}</span>
          </button>

          <div v-if="activeMenu === 'notifications'" class="nav-popover">
            <div class="nav-popover-header">
              <span>Notifications</span>
              <button v-if="unreadCount" type="button" class="nav-popover-link" @click="markAllRead">Mark all read</button>
            </div>
            <ul v-if="notifications.length" class="nav-popover-list">
              <li
                v-for="n in notifications"
                :key="n.id"
                class="nav-popover-item"
                :class="{ unread: !n.read }"
                @click="markRead(n.id)"
              >
                <strong>{{ n.title }}</strong>
                <span v-if="n.message">{{ n.message }}</span>
              </li>
            </ul>
            <p v-else class="nav-popover-empty">No notifications</p>
          </div>
        </div>

        <!-- Section 4: Help -->
        <button
          type="button"
          class="nav-icon-btn"
          aria-label="Help"
          :aria-expanded="activeMenu === 'help'"
          @click="toggleMenu('help')"
        >
          <AppIcon name="circle-question-mark" :size="16" />
        </button>

        <!-- Section 5: Save & Sync -->
        <button type="button" class="nav-sync-btn" @click="saveState(true)">
          <AppIcon name="save" :size="14" /> Save &amp; Sync
        </button>

        <!-- Section 6: Profile -->
        <button
          type="button"
          class="avatar-badge"
          aria-label="Profile"
          :aria-expanded="activeMenu === 'profile'"
          @click="toggleMenu('profile')"
        >
          {{ profile.avatarInitials }}
        </button>
      </div>
    </div>

    <!-- Student Profile Sub-bar -->
    <div class="student-bar">
      <div class="student-avatar-img">{{ profile.avatarInitials }}</div>
      <div class="student-details">
        <h2>
          {{ profile.name }}
          <span class="status-active-pill"><AppIcon name="check" :size="10" /> {{ profile.status }}</span>
        </h2>
        <div class="student-meta-text">
          Registration No: <strong>{{ profile.registrationNo }}</strong> &nbsp;•&nbsp; {{ profile.program }}
        </div>
      </div>
    </div>
  </header>
</template>
