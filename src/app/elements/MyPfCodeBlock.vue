<script setup lang="ts">
defineProps<{
  code: string
}>()
</script>

<template>
  <div class="pf-v6-c-code-block">
    <div class="pf-v6-c-code-block__content">
      <pre
        class="pf-v6-c-code-block__pre"
      ><code class="pf-v6-c-code-block__code">{{ code }}</code></pre>
    </div>
  </div>
</template>

<style scoped></style>
