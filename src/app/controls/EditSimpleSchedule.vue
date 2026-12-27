<script setup lang="ts">
import {
  PfFormGroup,
  PfFormHelperText,
  PfFormSelect,
  PfFormSelectOption,
  PfHelperText,
  PfHelperTextItem,
} from '@vue-patternfly/core'
import { computed } from 'vue'
import {
  useValidated,
  type ValidationRule,
} from '../composables/useValidated'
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

const requiredSchedule: ValidationRule<CronSpecialSchedule | ''> = (value) =>
  value === '' ? { status: 'error', message: 'Schedule is required' } : null

const validation = useValidated(selectedSchedule, [requiredSchedule])

const pfStatus = computed(() =>
  validation.status.value === 'info' ? 'default' : validation.status.value,
)
</script>

<template>
  <pf-form-group label="Run" field-id="simple-schedule">
    <pf-form-select
      id="simple-schedule"
      v-model="selectedSchedule"
      name="schedule"
      :validated="pfStatus"
      @blur="validation.validate()"
    >
      <pf-form-select-option value="" label="Select a schedule" placeholder />
      <pf-form-select-option
        v-for="option in simpleScheduleOptions"
        :key="option.value"
        :value="option.value"
        :label="option.label"
      />
    </pf-form-select>
    <pf-form-helper-text v-if="validation.message.value">
      <pf-helper-text>
        <pf-helper-text-item :variant="pfStatus">
          {{ validation.message.value }}
        </pf-helper-text-item>
      </pf-helper-text>
    </pf-form-helper-text>
  </pf-form-group>
</template>

<style scoped></style>
