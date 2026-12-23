<script setup lang="ts">
import {
  PfButton,
  PfCard,
  PfCardBody,
  PfCardTitle,
} from '@vue-patternfly/core'
import { onMounted, ref } from 'vue'
import JobHeader from './components/JobHeader.vue'
import JobList from './components/JobList.vue'
import JobModal from './components/JobModal.vue'

const output = ref('')
const errorMessage = ref('')
const isLoading = ref(true)

const t = (message: string) => window.cockpit.gettext(message)

function getErrorMessage(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'message' in error) {
    return String(error.message)
  }

  return String(error)
}

async function runUname(): Promise<void> {
  isLoading.value = true
  errorMessage.value = ''

  try {
    output.value = await window.cockpit.spawn(['uname', '-a'])
  } catch (error: unknown) {
    errorMessage.value = getErrorMessage(error)
  } finally {
    isLoading.value = false
  }
}

onMounted(runUname)
</script>

<template>
  <main class="pf-v6-c-page">
    <JobHeader/>
    <JobList/>
    <JobModal/>
    <section class="pf-v6-c-page__main-section">
      <h1 class="pf-v6-c-title pf-m-2xl">
        {{ t('Cockpit Vue Plugin') }}
      </h1>
      <p>{{ t('Your plugin is ready to build.') }}</p>

      <pf-card>
        <pf-card-title>{{ t('System information') }}</pf-card-title>
        <pf-card-body>
          <p>{{ t('This example runs uname -a on the Cockpit host.') }}</p>
          <pf-button variant="primary" :disabled="isLoading" @click="runUname">
            {{ isLoading ? t('Running...') : t('Run again') }}
          </pf-button>
          <p v-if="errorMessage" class="error" role="alert">
            {{ errorMessage }}
          </p>
          <pre v-else-if="output" aria-live="polite">{{ output }}</pre>
        </pf-card-body>
      </pf-card>
    </section>
  </main>
</template>

<style scoped>
pre {
  overflow-wrap: anywhere;
  white-space: pre-wrap;
}

.error {
  color: #b00;
}
</style>
