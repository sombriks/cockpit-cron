<script setup lang="ts">
import { useIntervalFn } from '@vueuse/core'
import { useCronDaemon } from '../composables/useCronDaemon'

const { running, name, interval, refresh } = useCronDaemon()

useIntervalFn(refresh, interval)
void refresh()
</script>

<template>
  <span>
    {{ running ? 'running' : 'stopped' }} ({{ name }})
  </span>
</template>

<style scoped></style>
