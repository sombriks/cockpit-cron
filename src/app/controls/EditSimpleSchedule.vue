<script setup lang="ts">
import { computed } from 'vue'
import {
  PfFormGroup,
  PfFormSelect,
  PfFormSelectOption,
} from '@vue-patternfly/core'
import {
  simpleScheduleOptions,
  type CronRuleDraft,
  type CronSpecialSchedule,
} from '../types/cron'

const schedule = defineModel<CronRuleDraft>({ required: true })

const selectedSchedule = computed<CronSpecialSchedule | ''>({
  get() {
    return schedule.value?.kind === 'special' ? schedule.value.expression : ''
  },
  set(expression) {
    schedule.value = expression ? { kind: 'special', expression } : null
  },
})
</script>

<template>
  <pf-form-group label="Run" field-id="simple-schedule">
    <pf-form-select
      id="simple-schedule"
      v-model="selectedSchedule"
      name="schedule"
    >
      <pf-form-select-option value="" label="Select a schedule" placeholder />
      <pf-form-select-option
        v-for="option in simpleScheduleOptions"
        :key="option.value"
        :value="option.value"
        :label="option.label"
      />
    </pf-form-select>
  </pf-form-group>
</template>

<style scoped></style>
