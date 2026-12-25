<script setup lang="ts">
import { onMounted } from 'vue'
import { useCronUsers } from '../composables/useCronUsers'
import { useCronJobs } from '../composables/useCronJobs'

const { isAdmin, usersWithCronJobs, eligibleUsers, currentUser, refresh } =
  useCronUsers()
const { selectedUser } = useCronJobs()

onMounted(refresh)
</script>

<template>
  <div>
    <p>Admin: {{ isAdmin }}</p>
    <p>Users with tasks {{ usersWithCronJobs }}</p>
    <p>possible Users {{ eligibleUsers }}</p>
    <p>Current user {{ currentUser }}</p>
    <p>Selected user {{ selectedUser }}</p>
  </div>
</template>

<style scoped></style>
