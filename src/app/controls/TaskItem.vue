<script setup lang="ts">
import type { CronTask } from '../composables/useCronJobs'
import { useCronJobs } from '../composables/useCronJobs'

const props = defineProps<{ item: CronTask }>()

const { currentTask, remove } = useCronJobs()

function confirmRemove() {
  // confirm remove and
  console.log('remover', props.item)
  remove(props.item)
}
</script>

<template>
  <div>
    {{ item.enabled }} {{ item.owner.username }} {{ item.schedule }}
    {{ item.commandLine }}
    <button @click="currentTask = { mode: 'edit', task: item }">
      selecionar
    </button>
    <button @click="confirmRemove">Remover</button>
  </div>
</template>

<style scoped></style>
