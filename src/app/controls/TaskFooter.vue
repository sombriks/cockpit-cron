<script setup lang="ts">
import { computed } from 'vue'
import { useCronJobs } from '../composables/useCronJobs'

const { cronTasks, totalCount } = useCronJobs()

const enabledCount = computed(
  () => cronTasks.value.filter((task) => task.enabled).length,
)
const disabledCount = computed(
  () => cronTasks.value.length - enabledCount.value,
)
</script>

<template>
  <p class="footer-summary">
    showing {{ cronTasks.length }} of {{ totalCount }} jobs ·
    {{ enabledCount }} enabled · {{ disabledCount }} disabled
  </p>
</template>

<style scoped>
.footer-summary {
  text-align: center;
}
</style>
