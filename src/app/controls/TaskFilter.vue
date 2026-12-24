<script setup lang="ts">
import { useCronJobs } from '../composables/useCronJobs'

const { query } = useCronJobs()
</script>

<template>
  <input v-model="query" placeholder="search by user or command" />
</template>

<style scoped></style>
