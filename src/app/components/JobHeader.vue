<script setup lang="ts">
import DaemonStatus from '../elements/DaemonStatus.vue'
import NewJobButton from '../elements/NewJobButton.vue'
import TaskFilter from '../controls/TaskFilter.vue'
import UserSelection from '../controls/UserSelection.vue'
import { useCronDaemon } from '../composables/useCronDaemon'
import { useCronJobs } from '../composables/useCronJobs'

const { running } = useCronDaemon()
const { selectedUser } = useCronJobs()
</script>

<template>
  <DaemonStatus />
  <NewJobButton v-if="running" />
  <UserSelection v-if="running" v-model="selectedUser" />
  <TaskFilter v-if="running" />
</template>

<style scoped></style>
