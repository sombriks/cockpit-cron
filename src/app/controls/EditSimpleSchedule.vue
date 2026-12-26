<script setup lang="ts">
import { computed } from 'vue'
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
  <label>
    Run
    <select v-model="selectedSchedule" name="schedule">
      <option value="">Select a schedule</option>
      <option
        v-for="option in simpleScheduleOptions"
        :key="option.value"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </label>
</template>

<style scoped></style>
