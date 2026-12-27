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

const commandLine = defineModel<string>({ required: true })

const requiredCommand: ValidationRule<string> = (value) =>
  value.trim() === ''
    ? { status: 'error', message: 'Command is required' }
    : null

const environmentInfo: ValidationRule<string> = () => ({
  status: 'info',
  message: 'Command must be valid in the target user environment',
})

const validation = useValidated(commandLine, [
  requiredCommand,
  environmentInfo,
])

const pfStatus = computed(() =>
  validation.status.value === 'info' ? 'default' : validation.status.value,
)
</script>

<template>
  <pf-form-group label="Command" field-id="job-command">
    <pf-text-input
      id="job-command"
      v-model="commandLine"
      type="text"
      name="commandLine"
      :validated="pfStatus"
      @blur="validation.validate()"
    />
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
