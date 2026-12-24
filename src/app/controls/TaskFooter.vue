<script setup lang="ts">
import { useCronJobs } from '../composables/useCronJobs'

const { cronTasks } = useCronJobs()
</script>

<template>
  <p>footer {{ cronTasks.length }}</p>
</template>

<style scoped></style>
