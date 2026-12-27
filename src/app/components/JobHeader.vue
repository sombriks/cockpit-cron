<script setup lang="ts">
import {
  PfCard,
  PfCardBody,
  PfCardHeader,
  PfFlex,
  PfFlexItem,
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
          <pf-flex align-items="center">
            <pf-flex-item>
              <pf-title heading-level="h1" size="xl">Cron Jobs</pf-title>
            </pf-flex-item>
            <pf-flex-item>
              <DaemonStatus />
            </pf-flex-item>
          </pf-flex>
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
          <pf-toolbar-item class="filter-item">
            <TaskFilter v-if="running" />
          </pf-toolbar-item>
        </pf-toolbar-content>
      </pf-toolbar>
    </pf-card-body>
  </pf-card>
</template>

<style scoped>
.filter-item {
  flex: 1 1 auto;
  min-width: 0;
}
</style>
