<script setup lang="ts">
import type { CronRule, CronRuleDraft } from '../types/cron'

const schedule = defineModel<CronRule | CronRuleDraft>({ required: true })
</script>

<template></template>

<style scoped></style>
