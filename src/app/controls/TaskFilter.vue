<script setup lang="ts">
import { PfSearchInput } from '@vue-patternfly/core'
import { useCronJobs } from '../composables/useCronJobs'

const { query } = useCronJobs()
</script>

<template>
  <pf-search-input
    v-model="query"
    aria-label="Filter jobs"
    placeholder="Filter jobs"
    @clear="query = ''"
  />
</template>

<style scoped></style>
