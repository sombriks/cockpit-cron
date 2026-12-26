<script setup lang="ts">
import { computed, onMounted } from 'vue'
import type { CronUser } from '../composables/useCronUsers'
import { useCronUsers } from '../composables/useCronUsers'

const props = withDefaults(defineProps<{ allUsers?: boolean }>(), {
  allUsers: false,
})
const selectedUser = defineModel<CronUser | null>({ required: true })

const { usersWithCronJobs, eligibleUsers, refresh } = useCronUsers()

const users = computed(() =>
  props.allUsers ? eligibleUsers.value : usersWithCronJobs.value,
)
const nullOptionLabel = computed(() =>
  props.allUsers ? 'Select user' : 'All users',
)

onMounted(refresh)
</script>

<template>
  <select v-model="selectedUser" :aria-label="nullOptionLabel">
    <option :value="null">{{ nullOptionLabel }}</option>
    <option v-for="user in users" :key="user.username" :value="user">
      {{ user.username }}
    </option>
  </select>
</template>

<style scoped></style>
