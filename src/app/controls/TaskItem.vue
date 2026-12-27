<script setup lang="ts">
import {
  PfDataListAction,
  PfDataListCell,
  PfDataListContent,
  PfDataListItem,
  PfDataListItemCells,
  PfDataListItemRow,
  PfDropdown,
  PfDropdownItem,
  PfLabel,
  PfTruncate,
} from '@vue-patternfly/core'
import { computed, ref } from 'vue'
import MyPfCodeBlock from '../elements/MyPfCodeBlock.vue'
import { useCronJobs } from '../composables/useCronJobs'
import type { CronTask } from '../types/cron'

const props = defineProps<{ item: CronTask }>()

const expanded = ref(false)
const actionsOpen = ref(false)

const scheduleText = computed(() =>
  props.item.schedule.kind === 'special'
    ? props.item.schedule.expression
    : Object.values(props.item.schedule.fields).join(' '),
)

const { currentTask, remove, save } = useCronJobs()

function editTask() {
  actionsOpen.value = false
  currentTask.value = { mode: 'edit', task: props.item }
}

function toggleEnabled() {
  actionsOpen.value = false
  save({ ...props.item, enabled: !props.item.enabled })
}

function confirmRemove() {
  actionsOpen.value = false
  remove(props.item)
}
</script>

<template>
  <pf-data-list-item v-model:expanded="expanded" expandable>
    <pf-data-list-item-row>
      <pf-data-list-item-cells>
        <pf-data-list-cell :width="1">
          <pf-label :status="item.enabled ? 'success' : 'warning'" compact>
            {{ item.enabled ? 'enabled' : 'disabled' }}
          </pf-label>
        </pf-data-list-cell>
        <pf-data-list-cell :width="1">
          {{ item.owner.username }}
        </pf-data-list-cell>
        <pf-data-list-cell :width="2">
          <code>{{ scheduleText }}</code>
        </pf-data-list-cell>
        <pf-data-list-cell :width="4">
          <pf-truncate :content="item.commandLine" />
        </pf-data-list-cell>
      </pf-data-list-item-cells>
      <pf-data-list-action :aria-label="`Actions for ${item.owner.username}`">
        <pf-dropdown v-model:open="actionsOpen" placement="bottom-end">
          <template #toggle>
            <button
              type="button"
              class="pf-v6-c-menu-toggle pf-m-plain"
              aria-label="Actions"
              @click="actionsOpen = !actionsOpen"
            >
              ⋮
            </button>
          </template>
          <pf-dropdown-item @click="editTask">Edit</pf-dropdown-item>
          <pf-dropdown-item @click="toggleEnabled">
            {{ item.enabled ? 'Disable' : 'Enable' }}
          </pf-dropdown-item>
          <pf-dropdown-item @click="confirmRemove">Remove</pf-dropdown-item>
        </pf-dropdown>
      </pf-data-list-action>
    </pf-data-list-item-row>
    <pf-data-list-content>
      <MyPfCodeBlock :code="item.commandLine" />
    </pf-data-list-content>
  </pf-data-list-item>
</template>

<style scoped></style>
