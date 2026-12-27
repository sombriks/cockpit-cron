<script setup lang="ts">
import { PfLabel } from '@vue-patternfly/core'
import { useIntervalFn } from '@vueuse/core'
import { computed } from 'vue'
import { useCronDaemon } from '../composables/useCronDaemon'

const { running, name, interval, refresh } = useCronDaemon()

const status = computed(() => {
  if (name.value === 'unknown') return 'warning'
  return running.value ? 'success' : 'danger'
})

const label = computed(() => {
  if (name.value === 'unknown') return 'unavailable'
  return `${running.value ? 'running' : 'stopped'} (${name.value})`
})

useIntervalFn(refresh, interval)
void refresh()
</script>

<template>
  <pf-label :status="status">{{ label }}</pf-label>
</template>

<style scoped></style>
