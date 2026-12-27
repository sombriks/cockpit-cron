<script setup lang="ts">
import { PfButton } from '@vue-patternfly/core'
import { useCronJobs } from '../composables/useCronJobs'
import type { CronTaskDraft } from '../types/cron'

const { currentTask } = useCronJobs()

function newTask() {
  const task: CronTaskDraft = {
    owner: null,
    enabled: false,
    commandLine: '',
    schedule: null,
  }

  currentTask.value = { mode: 'create', task }
}
</script>

<template>
  <pf-button variant="primary" @click="newTask">+ New task</pf-button>
</template>

<style scoped></style>
