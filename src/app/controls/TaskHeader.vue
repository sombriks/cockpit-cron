<script setup lang="ts">
import {
  PfButton,
  PfDataListAction,
  PfDataListCell,
  PfDataListControl,
  PfDataListItem,
  PfDataListItemCells,
  PfDataListItemRow,
  PfDataListToggle,
} from '@vue-patternfly/core'
import { useCronJobs } from '../composables/useCronJobs'

const { sortCriteria } = useCronJobs()

const columns = [
  { field: 'enabled', label: 'State', width: 1 as const },
  { field: 'owner', label: 'User', width: 1 as const },
  { field: 'schedule', label: 'Schedule', width: 2 as const },
  { field: 'commandLine', label: 'Command', width: 4 as const },
]

function toggleSort(field: string) {
  const current = sortCriteria.value
  if (!current || current.field !== field) {
    sortCriteria.value = { field, direction: 'asc' }
  } else if (current.direction === 'asc') {
    sortCriteria.value = { field, direction: 'desc' }
  } else {
    sortCriteria.value = null
  }
}

function sortIndicator(field: string): string {
  if (sortCriteria.value?.field !== field) return ''
  return sortCriteria.value.direction === 'asc' ? ' ↑' : ' ↓'
}
</script>

<template>
  <pf-data-list-item>
    <pf-data-list-item-row>
      <pf-data-list-control>
        <pf-data-list-toggle
          id="toggle-header-spacer"
          class="toggle-spacer"
          aria-hidden="true"
          tabindex="-1"
        />
      </pf-data-list-control>
      <pf-data-list-item-cells>
        <pf-data-list-cell
          v-for="col in columns"
          :key="col.field"
          :width="col.width"
        >
          <pf-button
            variant="plain"
            class="sort-button"
            @click="toggleSort(col.field)"
          >
            {{ col.label }}{{ sortIndicator(col.field) }}
          </pf-button>
        </pf-data-list-cell>
      </pf-data-list-item-cells>
      <pf-data-list-action aria-label="Actions header">
        <span class="actions-label">Actions</span>
      </pf-data-list-action>
    </pf-data-list-item-row>
  </pf-data-list-item>
</template>

<style scoped>
.toggle-spacer {
  visibility: hidden;
  pointer-events: none;
}

.sort-button {
  font-weight: var(--pf-t--global--font--weight--heading--default, 600);
  padding: 0;
}

.actions-label {
  display: inline-block;
  font-weight: var(--pf-t--global--font--weight--heading--default, 600);
  min-width: 4.5rem;
  text-align: center;
}
</style>
