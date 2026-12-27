<script setup lang="ts">
import {
  PfCard,
  PfCardBody,
  PfCardFooter,
  PfDataList,
  PfEmptyState,
  PfEmptyStateBody,
} from '@vue-patternfly/core'
import TaskFooter from '../controls/TaskFooter.vue'
import TaskHeader from '../controls/TaskHeader.vue'
import TaskItem from '../controls/TaskItem.vue'
import { useCronJobs } from '../composables/useCronJobs'

const { cronTasks, query } = useCronJobs()
</script>

<template>
  <pf-card compact>
    <pf-card-body>
      <pf-data-list compact aria-label="Cron jobs">
        <TaskHeader />
        <TaskItem v-for="item in cronTasks" :key="item.id" :item />
      </pf-data-list>
      <pf-empty-state
        v-if="cronTasks.length === 0"
        :title-text="query.trim() ? 'No matching cron jobs' : 'No cron jobs'"
        heading-level="h2"
      >
        <pf-empty-state-body>
          {{
            query.trim()
              ? 'No jobs match the current filter. Try adjusting or clearing your search.'
              : 'There are no scheduled cron jobs for the selected user.'
          }}
        </pf-empty-state-body>
      </pf-empty-state>
    </pf-card-body>
    <pf-card-footer>
      <TaskFooter />
    </pf-card-footer>
  </pf-card>
</template>

<style scoped></style>
