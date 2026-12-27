<script setup lang="ts">
import {
  PfCard,
  PfCardBody,
  PfCardHeader,
  PfLevel,
  PfLevelItem,
  PfTitle,
  PfToolbar,
  PfToolbarContent,
  PfToolbarItem,
} from '@vue-patternfly/core'
import TaskFilter from '../controls/TaskFilter.vue'
import UserSelection from '../controls/UserSelection.vue'
import DaemonStatus from '../elements/DaemonStatus.vue'
import NewJobButton from '../elements/NewJobButton.vue'
import { useCronDaemon } from '../composables/useCronDaemon'
import { useCronJobs } from '../composables/useCronJobs'

const { running } = useCronDaemon()
const { selectedUser } = useCronJobs()
</script>

<template>
  <pf-card>
    <pf-card-header>
      <pf-level>
        <pf-level-item>
          <DaemonStatus />
        </pf-level-item>
        <pf-level-item>
          <pf-title heading-level="h1" size="xl">Cron Jobs</pf-title>
        </pf-level-item>
        <pf-level-item>
          <NewJobButton v-if="running" />
        </pf-level-item>
      </pf-level>
    </pf-card-header>
    <pf-card-body>
      <pf-toolbar>
        <pf-toolbar-content>
          <pf-toolbar-item>
            <UserSelection v-if="running" v-model="selectedUser" />
          </pf-toolbar-item>
          <pf-toolbar-item> <TaskFilter v-if="running" /> </pf-toolbar-item>
        </pf-toolbar-content>
      </pf-toolbar>
    </pf-card-body>
  </pf-card>
</template>

<style scoped></style>
