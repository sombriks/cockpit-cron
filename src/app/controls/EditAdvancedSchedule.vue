<script setup lang="ts">
import { PfFormGroup, PfTextInput } from '@vue-patternfly/core'
import { computed } from 'vue'
import type {
  CronRule,
  CronRuleDraft,
  CronScheduleFields,
} from '../types/cron'

const schedule = defineModel<CronRule | CronRuleDraft>({ required: true })

const defaultFields: CronScheduleFields = {
  minute: '*',
  hour: '*',
  dayOfMonth: '*',
  month: '*',
  dayOfWeek: '*',
}

const fields = computed<CronScheduleFields>(() =>
  schedule.value?.kind === 'fields' ? schedule.value.fields : defaultFields,
)

function updateField(field: keyof CronScheduleFields, value: string) {
  schedule.value = {
    kind: 'fields',
    fields: {
      ...fields.value,
      [field]: value,
    },
  }
}
</script>

<template>
  <div class="advanced-schedule-grid">
    <pf-form-group label="Minute" field-id="cron-minute">
      <pf-text-input
        id="cron-minute"
        :model-value="fields.minute"
        @update:model-value="(val) => updateField('minute', val)"
      />
    </pf-form-group>
    <pf-form-group label="Hour" field-id="cron-hour">
      <pf-text-input
        id="cron-hour"
        :model-value="fields.hour"
        @update:model-value="(val) => updateField('hour', val)"
      />
    </pf-form-group>
    <pf-form-group label="Day of month" field-id="cron-day-of-month">
      <pf-text-input
        id="cron-day-of-month"
        :model-value="fields.dayOfMonth"
        @update:model-value="(val) => updateField('dayOfMonth', val)"
      />
    </pf-form-group>
    <pf-form-group label="Month" field-id="cron-month">
      <pf-text-input
        id="cron-month"
        :model-value="fields.month"
        @update:model-value="(val) => updateField('month', val)"
      />
    </pf-form-group>
    <pf-form-group label="Day of week" field-id="cron-day-of-week">
      <pf-text-input
        id="cron-day-of-week"
        :model-value="fields.dayOfWeek"
        @update:model-value="(val) => updateField('dayOfWeek', val)"
      />
    </pf-form-group>
  </div>
</template>

<style scoped>
.advanced-schedule-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}
</style>
