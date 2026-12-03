<script setup lang="ts">
// The server's bot, read from the app's public API (same origin), so the
// guide always names the bot users have to add to their group.
import { onMounted, ref } from 'vue'

const props = defineProps<{ fallback?: string }>()
const name = ref<string | null>(null)

onMounted(async () => {
  try {
    const res = await fetch('/api/v1/telegram/bot')
    if (!res.ok) return
    const data = await res.json()
    name.value = data.username ?? null
  } catch {
    /* offline or another host: keep the fallback */
  }
})
</script>

<template>
  <code>@{{ name || props.fallback || 'TM_1005_BOT' }}</code>
</template>
