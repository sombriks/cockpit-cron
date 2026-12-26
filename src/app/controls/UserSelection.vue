<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useCronUsers } from '../composables/useCronUsers'
import { useCronJobs } from '../composables/useCronJobs'

const props = defineProps({ allUsers: { default: false } })

const { isAdmin, usersWithCronJobs, eligibleUsers, currentUser, refresh } =
  useCronUsers()
const { selectedUser } = useCronJobs()

const users = computed(() =>
  props.allUsers ? eligibleUsers.value : usersWithCronJobs.value,
)

onMounted(refresh)
</script>

<template>
  <div>
    <p>Admin: {{ isAdmin }}</p>
    <p>Users {{ users }}</p>
    <p>Current user {{ currentUser }}</p>
    <p>Selected user {{ selectedUser }}</p>
  </div>
</template>

<style scoped></style>
