<script setup lang="ts">
const commandLine = defineModel<string>({ required: true })
</script>

<template>
  <label>
    Command
    <input v-model="commandLine" type="text" name="commandLine" />
  </label>
</template>

<style scoped></style>
