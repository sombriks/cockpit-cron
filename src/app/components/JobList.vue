<script setup lang="ts">
import TaskHeader from '../controls/TaskHeader.vue'
import TaskItem from '../controls/TaskItem.vue'
import TaskFooter from '../controls/TaskFooter.vue'
import { useCronJobs } from '../composables/useCronJobs'

const { cronTasks, sortCriteria, totalCount } = useCronJobs()
</script>

<template>
  <TaskHeader />
  <TaskItem v-for="item in cronTasks" :key="item.id" :item />
  <TaskFooter />
</template>

<style scoped></style>
