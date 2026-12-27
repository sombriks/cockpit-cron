<script setup lang="ts">
import {
  PfMenuItem,
  PfMenuToggle,
  PfSelect,
  PfTextInputGroup,
  PfTextInputGroupMain,
} from '@vue-patternfly/core'
import { computed, onMounted, ref, watch } from 'vue'
import { useCronUsers } from '../composables/useCronUsers'
import type { CronUser } from '../types/cron'

const props = withDefaults(defineProps<{ allUsers?: boolean }>(), {
  allUsers: false,
})
const selectedUser = defineModel<CronUser | null>({ required: true })

const { usersWithCronJobs, eligibleUsers, refresh } = useCronUsers()

const open = ref(false)
const filterText = ref('')

const users = computed(() =>
  props.allUsers ? eligibleUsers.value : usersWithCronJobs.value,
)
const nullOptionLabel = computed(() =>
  props.allUsers ? 'Select user' : 'All users',
)

const filteredUsers = computed(() => {
  const query = filterText.value.trim().toLocaleLowerCase()
  if (!query) return users.value
  return users.value.filter((user) =>
    user.username.toLocaleLowerCase().includes(query),
  )
})

const selectedUsername = computed<string | null>({
  get: () => selectedUser.value?.username ?? null,
  set: (username) => {
    if (!username) {
      selectedUser.value = null
      filterText.value = ''
      return
    }
    const found = users.value.find((u) => u.username === username) ?? null
    selectedUser.value = found
    filterText.value = found?.username ?? ''
  },
})

watch(selectedUser, (user) => {
  if (!open.value) filterText.value = user?.username ?? ''
})

function onToggleClick() {
  open.value = !open.value
}

function onInputClick() {
  if (!open.value) open.value = true
}

function onSelect() {
  open.value = false
}

onMounted(refresh)
</script>

<template>
  <pf-select
    v-model:open="open"
    v-model:selected="selectedUsername"
    variant="typeahead"
    max-menu-height="250px"
    @select="onSelect"
  >
    <template #toggle>
      <pf-menu-toggle
        variant="typeahead"
        :expanded="open"
        full-width
        @click="onToggleClick"
      >
        <pf-text-input-group plain>
          <pf-text-input-group-main
            v-model="filterText"
            type="text"
            :aria-label="nullOptionLabel"
            :placeholder="nullOptionLabel"
            autocomplete="off"
            @click="onInputClick"
          />
        </pf-text-input-group>
      </pf-menu-toggle>
    </template>

    <pf-menu-item :item-id="null">{{ nullOptionLabel }}</pf-menu-item>
    <pf-menu-item
      v-for="user in filteredUsers"
      :key="user.username"
      :item-id="user.username"
    >
      {{ user.username }}
    </pf-menu-item>
    <pf-menu-item v-if="filteredUsers.length === 0" disabled>
      No results found
    </pf-menu-item>
  </pf-select>
</template>

<style scoped></style>
