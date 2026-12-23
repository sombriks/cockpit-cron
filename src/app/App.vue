<script setup lang="ts">
import JobHeader from './components/JobHeader.vue'
import JobList from './components/JobList.vue'
import JobModal from './components/JobModal.vue'
import { useCronDaemon } from './composables/useCronDaemon'

const { running } = useCronDaemon()
</script>

<template>
  <JobHeader />
  <JobList v-if="running" />
  <JobModal />
</template>
