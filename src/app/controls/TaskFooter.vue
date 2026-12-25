<script setup lang="ts">
import { useCronJobs } from '../composables/useCronJobs'

const { cronTasks, totalCount } = useCronJobs()
</script>

<template>
  <p>footer {{ cronTasks.length }} of {{ totalCount }}</p>
</template>

<style scoped></style>
