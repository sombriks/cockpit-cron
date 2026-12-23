<script setup lang="ts">
import DaemonStatus from '../elements/DaemonStatus.vue'
import NewJobButton from '../elements/NewJobButton.vue'
import TaskFilter from '../controls/TaskFilter.vue'
import UserSelection from '../controls/UserSelection.vue'
</script>

<template>
  <DaemonStatus />
  <NewJobButton />
  <UserSelection />
  <TaskFilter />
</template>

<style scoped></style>
