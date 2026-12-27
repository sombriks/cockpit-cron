<script setup lang="ts">
import {
  PfFormGroup,
  PfFormHelperText,
  PfHelperText,
  PfHelperTextItem,
  PfTextInput,
} from '@vue-patternfly/core'
import { computed } from 'vue'
import {
  useValidated,
  type ValidationRule,
} from '../composables/useValidated'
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

const MONTH_NAMES = [
  'JAN',
  'FEB',
  'MAR',
  'APR',
  'MAY',
  'JUN',
  'JUL',
  'AUG',
  'SEP',
  'OCT',
  'NOV',
  'DEC',
]
const DOW_NAMES = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT']

function required(label: string): ValidationRule<string> {
  return (value) =>
    value.trim() === ''
      ? { status: 'error', message: `${label} is required` }
      : null
}

function cronFieldRule(
  min: number,
  max: number,
  names?: string[],
): ValidationRule<string> {
  const parseValue = (token: string): number | null => {
    if (/^\d+$/.test(token)) {
      const n = Number(token)
      return n >= min && n <= max ? n : null
    }
    if (names) {
      const idx = names.indexOf(token.toUpperCase())
      return idx !== -1 ? idx + min : null
    }
    return null
  }

  return (value) => {
    const trimmed = value.trim()
    const parts = trimmed.split(',')
    for (const part of parts) {
      if (!part) return { status: 'error', message: 'Invalid empty list item' }

      const [rangePart, stepPart, ...extra] = part.split('/')
      if (extra.length > 0) {
        return { status: 'error', message: 'Invalid step syntax' }
      }
      if (stepPart !== undefined) {
        if (!/^\d+$/.test(stepPart) || Number(stepPart) < 1) {
          return { status: 'error', message: 'Step must be a positive integer' }
        }
      }

      if (rangePart === '*') continue

      const [startToken, endToken, ...rangeExtra] = rangePart.split('-')
      if (rangeExtra.length > 0) {
        return { status: 'error', message: 'Invalid range syntax' }
      }
      const start = parseValue(startToken)
      if (start === null) {
        return {
          status: 'error',
          message: `Use ${min}-${max}, *, -, / or ,`,
        }
      }
      if (endToken !== undefined) {
        const end = parseValue(endToken)
        if (end === null || end < start) {
          return {
            status: 'error',
            message: `Invalid range (${min}-${max})`,
          }
        }
      }
    }
    return null
  }
}

function createField(
  key: keyof CronScheduleFields,
  label: string,
  min: number,
  max: number,
  names?: string[],
) {
  const value = computed<string>({
    get: () => fields.value[key],
    set: (raw) => updateField(key, names ? raw.toUpperCase() : raw),
  })

  const validation = useValidated(value, [
    required(label),
    cronFieldRule(min, max, names),
  ])

  return { key, label, value, validation }
}

const minute = createField('minute', 'Minute', 0, 59)
const hour = createField('hour', 'Hour', 0, 23)
const dayOfMonth = createField('dayOfMonth', 'Day of month', 1, 31)
const month = createField('month', 'Month', 1, 12, MONTH_NAMES)
const dayOfWeek = createField('dayOfWeek', 'Day of week', 0, 7, DOW_NAMES)

const fieldItems = [minute, hour, dayOfMonth, month, dayOfWeek]

function pfValidated(status: string) {
  return status === 'info'
    ? 'default'
    : (status as 'default' | 'success' | 'warning' | 'error')
}
</script>

<template>
  <div class="advanced-schedule-grid">
    <pf-form-group
      v-for="item in fieldItems"
      :key="item.key"
      :label="item.label"
      :field-id="`cron-${item.key}`"
    >
      <pf-text-input
        :id="`cron-${item.key}`"
        v-model="item.value.value"
        :validated="pfValidated(item.validation.status.value)"
        @blur="item.validation.validate()"
      />
      <pf-form-helper-text v-if="item.validation.message.value">
        <pf-helper-text>
          <pf-helper-text-item
            :variant="pfValidated(item.validation.status.value)"
          >
            {{ item.validation.message.value }}
          </pf-helper-text-item>
        </pf-helper-text>
      </pf-form-helper-text>
    </pf-form-group>
  </div>
</template>

<style scoped>
.advanced-schedule-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
  align-items: start;
}

@media (max-width: 576px) {
  .advanced-schedule-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
