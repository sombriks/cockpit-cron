<script setup lang="ts">
import { PfAlert, PfAlertGroup } from '@vue-patternfly/core'
import { useCronJobs } from '../composables/useCronJobs'

const { saveError, saveSuccess } = useCronJobs()
</script>

<template>
  <pf-alert-group toast live-region class="centered-alerts">
    <pf-alert
      v-if="saveSuccess"
      variant="success"
      title="Saved"
      @close="saveSuccess = null"
    >
      {{ saveSuccess }}
    </pf-alert>
    <pf-alert
      v-if="saveError"
      variant="danger"
      title="Could not save crontab"
      @close="saveError = null"
    >
      {{ saveError }}
    </pf-alert>
  </pf-alert-group>
</template>

<style scoped>
.centered-alerts {
  inset-inline-start: 50%;
  inset-inline-end: auto;
  transform: translateX(-50%);
}
</style>
