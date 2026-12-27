<script setup lang="ts">
import { computed } from 'vue'
import { useCloned } from '@vueuse/core'
import {
  PfButton,
  PfModal,
  PfModalBody,
  PfModalFooter,
  PfModalHeader,
  PfSwitch,
} from '@vue-patternfly/core'
import EditAdvancedSchedule from '../controls/EditAdvancedSchedule.vue'
import EditCommandLine from '../controls/EditCommandLine.vue'
import EditSimpleSchedule from '../controls/EditSimpleSchedule.vue'
import UserSelection from '../controls/UserSelection.vue'
import { useCronJobs } from '../composables/useCronJobs'

const { currentTask, save } = useCronJobs()

const taskSource = computed(() => currentTask.value?.task ?? null)

const { cloned: task } = useCloned(taskSource)

const validTask = computed(() => task?.value) // implement validations

function doSave() {
  if (validTask.value) save(validTask.value)
}
</script>

<template>
  <pf-modal v-if="task" open no-close max-width="min(70vw, 40rem)">
    <pf-modal-header title="Basic modal" />
    <pf-modal-body>
      <UserSelection allUsers v-model="task.owner" />
      <p><pf-switch v-model:checked="task.enabled" label="Job is enabled" /></p>
      <EditCommandLine v-model="task.commandLine" />
      <EditSimpleSchedule v-model="task.schedule" />
      <EditAdvancedSchedule v-model="task.schedule" />
    </pf-modal-body>
    <pf-modal-footer>
      <pf-button variant="primary" @click="doSave">Confirm</pf-button>
      <pf-button variant="link" @click="currentTask = null">Cancel</pf-button>
    </pf-modal-footer>
  </pf-modal>
</template>

<style scoped></style>
