<script setup lang="ts">
import { computed } from 'vue'
import { useCloned } from '@vueuse/core'
import { useCronJobs } from '../composables/useCronJobs'
import { useCronUsers } from '../composables/useCronUsers'

const { currentTask, selectedUser, save } = useCronJobs()
const { isAdmin, eligibleUsers, currentUser } = useCronUsers()

const taskSource = computed(() => currentTask.value?.task ?? null)

const { cloned: task } = useCloned(taskSource)

const validTask = computed(() => task?.value) // implement validations

function doSave() {
  if (validTask.value) save(validTask.value)
}
</script>

<template>
  <div>
    <p>modal</p>
    <p>task: {{ task }}</p>
    <p>selectedUser: {{ selectedUser }}</p>
    <p>isAdmin: {{ isAdmin }}</p>
    <p>currentTask: {{ currentTask }}</p>
    <p v-if="task"><input type="checkbox" v-model="task.enabled" /></p>
    <button @click="currentTask = null">cancel</button>
    <button @click="doSave">save</button>
  </div>
</template>

<style scoped></style>
