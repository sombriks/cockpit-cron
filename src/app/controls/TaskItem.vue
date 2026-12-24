<script setup lang="ts">
import type { CronTask } from '../composables/useCronJobs'

defineProps<{ item: CronTask }>()
</script>

<template>
  <div>
    {{ item.enabled }} {{ item.owner.username }} {{ item.schedule }} {{ item.commandLine }}
  </div>
</template>

<style scoped></style>
