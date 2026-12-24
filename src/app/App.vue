<script setup lang="ts">
import JobHeader from './components/JobHeader.vue'
import JobList from './components/JobList.vue'
import JobModal from './components/JobModal.vue'
import { useCronDaemon } from './composables/useCronDaemon'
import { useCronJobs } from './composables/useCronJobs'

const { running } = useCronDaemon()
const { currentTask } = useCronJobs()
</script>

<template>
  <JobHeader />
  <JobList v-if="running" />
  <JobModal v-if="currentTask" />
</template>
