<script setup lang="ts">
import {
  PfCard,
  PfCardBody,
  PfCardFooter,
  PfDataList,
} from '@vue-patternfly/core'
import TaskFooter from '../controls/TaskFooter.vue'
import TaskHeader from '../controls/TaskHeader.vue'
import TaskItem from '../controls/TaskItem.vue'
import { useCronJobs } from '../composables/useCronJobs'

const { cronTasks } = useCronJobs()
</script>

<template>
  <pf-card compact>
    <pf-card-body>
      <pf-data-list compact aria-label="Cron jobs">
        <TaskHeader />
        <TaskItem v-for="item in cronTasks" :key="item.id" :item />
      </pf-data-list>
    </pf-card-body>
    <pf-card-footer>
      <TaskFooter />
    </pf-card-footer>
  </pf-card>
</template>

<style scoped></style>
