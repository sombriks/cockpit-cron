<script setup lang="ts">
import type { CronTaskDraft } from '../types/cron'
import { useCronJobs } from '../composables/useCronJobs'

const { currentTask } = useCronJobs()

function newTask() {
  const task: CronTaskDraft = {
    owner: null,
    enabled: true,
    commandLine: '',
    schedule: null,
  }

  currentTask.value = { mode: 'create', task }
}
</script>

<template>
  <button @click="newTask">new task</button>
</template>

<style scoped></style>
