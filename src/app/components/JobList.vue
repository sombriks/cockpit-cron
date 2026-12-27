<script setup lang="ts">
import {
  PfCard,
  PfCardBody,
  PfCardFooter,
  PfCardHeader,
} from '@vue-patternfly/core'
import TaskFooter from '../controls/TaskFooter.vue'
import TaskHeader from '../controls/TaskHeader.vue'
import TaskItem from '../controls/TaskItem.vue'
import { useCronJobs } from '../composables/useCronJobs'

const { cronTasks, sortCriteria, totalCount } = useCronJobs()
</script>

<template>
  <pf-card>
    <pf-card-header>
      <TaskHeader />
    </pf-card-header>
    <pf-card-body>
      <TaskItem v-for="item in cronTasks" :key="item.id" :item />
    </pf-card-body>
    <pf-card-footer>
      <TaskFooter />
    </pf-card-footer>
  </pf-card>
</template>

<style scoped></style>
