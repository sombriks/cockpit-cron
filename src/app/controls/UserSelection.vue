<script setup lang="ts">
import { onMounted } from 'vue'
import { useCronUsers } from '../composables/useCronUsers'

const { isAdmin, usersWithCronJobs, currentUser, refresh } = useCronUsers()

onMounted(refresh)
</script>

<template>
  <div>
    <p>Admin: {{ isAdmin }}</p>
    <p>{{ usersWithCronJobs }}</p>
    <p>{{ currentUser }}</p>
  </div>
</template>

<style scoped></style>
