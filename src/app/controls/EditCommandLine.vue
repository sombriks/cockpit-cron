<script setup lang="ts">
import { PfFormGroup, PfTextInput } from '@vue-patternfly/core'

const commandLine = defineModel<string>({ required: true })
</script>

<template>
  <pf-form-group label="Command" field-id="job-command">
    <pf-text-input
      id="job-command"
      v-model="commandLine"
      type="text"
      name="commandLine"
    />
  </pf-form-group>
</template>

<style scoped></style>
