<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useCloned } from '@vueuse/core'
import {
  PfButton,
  PfFlex,
  PfForm,
  PfFormGroup,
  PfLevel,
  PfLevelItem,
  PfModal,
  PfModalBody,
  PfModalFooter,
  PfModalHeader,
  PfRadio,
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

const scheduleMode = ref<'simple' | 'advanced'>('simple')

watch(
  taskSource,
  (source) => {
    scheduleMode.value =
      source?.schedule?.kind === 'fields' ? 'advanced' : 'simple'
  },
  { immediate: true },
)

watch(scheduleMode, (mode) => {
  if (!task.value) return
  if (mode === 'advanced' && task.value.schedule?.kind !== 'fields') {
    task.value.schedule = {
      kind: 'fields',
      fields: {
        minute: '*',
        hour: '*',
        dayOfMonth: '*',
        month: '*',
        dayOfWeek: '*',
      },
    }
  } else if (mode === 'simple' && task.value.schedule?.kind !== 'special') {
    task.value.schedule = { kind: 'special', expression: '' }
  }
})

const modalTitle = computed(() =>
  currentTask.value?.mode === 'edit' ? 'Edit cron job' : 'New cron job',
)

const numericField = /^[0-9*/,-]+$/
const namedField = /^[A-Za-z0-9*/,-]+$/

const validTask = computed(() => {
  const current = task.value
  if (!current) return false
  if (!current.owner) return false
  if (!current.commandLine.trim()) return false
  if (!current.schedule) return false

  if (current.schedule.kind === 'special') {
    return current.schedule.expression !== ''
  }

  const { minute, hour, dayOfMonth, month, dayOfWeek } =
    current.schedule.fields
  return (
    numericField.test(minute) &&
    numericField.test(hour) &&
    numericField.test(dayOfMonth) &&
    namedField.test(month) &&
    namedField.test(dayOfWeek)
  )
})

function doSave() {
  if (validTask.value && task.value) save(task.value)
}
</script>

<template>
  <pf-modal v-if="task" open no-close max-width="min(70vw, 40rem)">
    <pf-modal-header :title="modalTitle" />
    <pf-modal-body>
      <pf-form>
        <pf-form-group label="User" field-id="job-user">
          <UserSelection allUsers v-model="task.owner" />
        </pf-form-group>
        <EditCommandLine v-model="task.commandLine" />
        <pf-form-group field-id="job-enabled">
          <pf-switch
            id="job-enabled"
            v-model:checked="task.enabled"
            label="Job is enabled"
          />
        </pf-form-group>
        <pf-form-group label="Schedule" field-id="job-schedule-mode">
          <pf-flex>
            <pf-radio
              id="schedule-mode-simple"
              v-model="scheduleMode"
              name="scheduleMode"
              value="simple"
              label="Simple"
            />
            <pf-radio
              id="schedule-mode-advanced"
              v-model="scheduleMode"
              name="scheduleMode"
              value="advanced"
              label="Advanced"
            />
          </pf-flex>
        </pf-form-group>
        <EditSimpleSchedule
          v-if="scheduleMode === 'simple'"
          v-model="task.schedule"
        />
        <EditAdvancedSchedule v-else v-model="task.schedule" />
      </pf-form>
    </pf-modal-body>
    <pf-modal-footer>
      <pf-level class="modal-footer-level">
        <pf-level-item>
          <pf-button variant="link" @click="currentTask = null">
            Cancel
          </pf-button>
        </pf-level-item>
        <pf-level-item>
          <pf-button
            variant="primary"
            :disabled="!validTask"
            @click="doSave"
          >
            Save job
          </pf-button>
        </pf-level-item>
      </pf-level>
    </pf-modal-footer>
  </pf-modal>
</template>

<style scoped>
.modal-footer-level {
  width: 100%;
}
</style>
