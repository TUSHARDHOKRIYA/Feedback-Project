<script setup>
import { ref, onMounted } from 'vue'
import AppIcon from './AppIcon.vue'

const props = defineProps({ initial: { type: String, default: '' } })
const emit = defineEmits(['save', 'close'])

const text = ref(props.initial)
const textarea = ref(null)
onMounted(() => textarea.value?.focus())
</script>

<template>
  <Teleport to="body">
    <div class="suggestion-backdrop" @click.self="emit('close')" @keydown.esc="emit('close')">
      <section class="suggestion-modal" role="dialog" aria-modal="true" aria-labelledby="suggestion-title">
        <div class="suggestion-modal-header">
          <div>
            <div class="suggestion-eyebrow">Optional response</div>
            <h2 id="suggestion-title">Share your thought</h2>
          </div>
          <button class="suggestion-close" type="button" aria-label="Close suggestion box" @click="emit('close')">
            <AppIcon name="x" :size="18" />
          </button>
        </div>
        <p class="suggestion-modal-copy">Add context that will help us understand your rating.</p>
        <form @submit.prevent="emit('save', text.trim())">
          <label class="suggestion-label" for="suggestion-text">Your suggestion</label>
          <textarea
            id="suggestion-text"
            ref="textarea"
            v-model="text"
            class="suggestion-textarea"
            maxlength="500"
            placeholder="Tell us a little more..."
          ></textarea>
          <div class="suggestion-modal-actions">
            <button class="suggestion-cancel" type="button" @click="emit('close')">Cancel</button>
            <button class="btn-nav-continue suggestion-save" type="submit">Save suggestion</button>
          </div>
        </form>
      </section>
    </div>
  </Teleport>
</template>
