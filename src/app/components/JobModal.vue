<script setup lang="ts">
import { computed } from 'vue'
import { useCloned } from '@vueuse/core'
import EditAdvancedSchedule from '../controls/EditAdvancedSchedule.vue'
import EditCommandLine from '../controls/EditCommandLine.vue'
import EditSimpleSchedule from '../controls/EditSimpleSchedule.vue'
import UserSelection from '../controls/UserSelection.vue'
import { useCronJobs } from '../composables/useCronJobs'

const { currentTask, save } = useCronJobs()

const taskSource = computed(() => currentTask.value?.task ?? null)

const { cloned: task } = useCloned(taskSource)

const validTask = computed(() => task?.value) // implement validations

function doSave() {
  if (validTask.value) save(validTask.value)
}
</script>

<template>
  <div v-if="task">
    <UserSelection allUsers v-model="task.owner" />
    <p><input type="checkbox" v-model="task.enabled" /></p>
    <EditCommandLine v-model="task.commandLine" />
    <EditSimpleSchedule v-model="task.schedule" />
    <EditAdvancedSchedule v-model="task.schedule" />
    <button @click="currentTask = null">cancel</button>
    <button @click="doSave">save</button>
  </div>
</template>

<style scoped></style>
