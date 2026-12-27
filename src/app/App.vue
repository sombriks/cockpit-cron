<script setup lang="ts">
import {
  PfPage,
  PfPageSection,
  PfStack,
  PfStackItem,
} from '@vue-patternfly/core'
import AppAlerts from './components/AppAlerts.vue'
import JobHeader from './components/JobHeader.vue'
import JobList from './components/JobList.vue'
import JobModal from './components/JobModal.vue'
import { useCronDaemon } from './composables/useCronDaemon'
import { useCronJobs } from './composables/useCronJobs'

const { running } = useCronDaemon()
const { currentTask } = useCronJobs()
</script>

<template>
  <pf-page>
    <pf-page-section>
      <pf-stack has-gutter>
        <pf-stack-item>
          <JobHeader />
        </pf-stack-item>
        <pf-stack-item>
          <JobList v-if="running" />
        </pf-stack-item>
      </pf-stack>
    </pf-page-section>
    <JobModal v-if="currentTask" />
    <AppAlerts />
  </pf-page>
</template>

<style scoped>
[has-gutter] {
  gap: 1rem;
}
</style>
