import { computed, ref, watch } from 'vue'
import { createGlobalState, refDebounced } from '@vueuse/core'
import { useCronUsers } from './useCronUsers'
import {
  cronSpecialSchedules,
  type CronRule,
  type CronRuleDraft,
  type CronSpecialSchedule,
  type CronTask,
  type CronTaskDraft,
  type CronUser,
  type Crontab,
  type CurrentTask,
  type JobSortCriteria,
} from '../types/cron'

interface CrontabWrite {
  owner: CronUser
  source: string
}

const useSharedCronJobs = createGlobalState(() => {
  const cronTabs = ref<Crontab[]>([])
  const currentTask = ref<CurrentTask>(null)
  const selectedUser = ref<CronUser | null>(null)
  const query = ref('')
  const debouncedQuery = refDebounced(query, 300)
  const sortCriteria = ref<JobSortCriteria | null>(null)
  const pendingWrites = ref<CrontabWrite[]>([])
  const isSaving = ref(false)
  const saveError = ref<string | null>(null)
  const saveSuccess = ref<string | null>(null)

  const allCronTasks = computed(() => {
    return cronTabs.value.flatMap((tab) => tab.tasks)
  })
  const cronTasks = computed(() => {
    const normalizedQuery = debouncedQuery.value.trim().toLocaleLowerCase()
    const filteredTasks = allCronTasks.value.filter((task) => {
      if (!normalizedQuery) return true

      const schedule =
        task.schedule.kind === 'special'
          ? task.schedule.expression
          : Object.values(task.schedule.fields).join(' ')

      return [task.owner.username, task.commandLine, schedule].some((value) =>
        value.toLocaleLowerCase().includes(normalizedQuery),
      )
    })

    if (!sortCriteria.value) return filteredTasks

    const { field, direction } = sortCriteria.value
    const sortValue = (task: CronTask): string => {
      switch (field) {
        case 'owner':
        case 'user':
          return task.owner.username
        case 'enabled':
          return task.enabled ? 'enabled' : 'disabled'
        case 'schedule':
          return task.schedule.kind === 'special'
            ? task.schedule.expression
            : Object.values(task.schedule.fields).join(' ')
        case 'commandLine':
        case 'command':
          return task.commandLine
        default:
          return ''
      }
    }

    const directionFactor = direction === 'asc' ? 1 : -1
    return [...filteredTasks].sort(
      (left, right) =>
        directionFactor *
        sortValue(left).localeCompare(sortValue(right), undefined, {
          numeric: true,
          sensitivity: 'base',
        }),
    )
  })
  const totalCount = computed(() => allCronTasks.value.length)

  const { isAdmin, usersWithCronJobs, refresh: refreshUsers } = useCronUsers()

  function parseSchedule(schedule: string): CronRule {
    const normalizedSchedule = schedule.trim()
    const specialSchedule = cronSpecialSchedules.find(
      (candidate) => candidate.value === normalizedSchedule,
    )

    if (specialSchedule) {
      return {
        kind: 'special',
        expression: specialSchedule.value,
      }
    }

    const fields = normalizedSchedule.split(/\s+/)
    const [minute, hour, dayOfMonth, month, dayOfWeek] = fields
    const numericField = /^[0-9*/,-]+$/
    const namedField = /^[A-Za-z0-9*/,-]+$/

    if (
      fields.length !== 5 ||
      !numericField.test(minute) ||
      !numericField.test(hour) ||
      !numericField.test(dayOfMonth) ||
      !namedField.test(month) ||
      !namedField.test(dayOfWeek)
    ) {
      throw new Error(`Invalid cron schedule: ${schedule}`)
    }

    return {
      kind: 'fields',
      fields: { minute, hour, dayOfMonth, month, dayOfWeek },
    }
  }

  function parseTasks(owner: CronUser, source: string): CronTask[] {
    return source.split(/\r?\n/).flatMap((line, i) => {
      let taskLine = line.trim()
      if (!taskLine) return []

      const enabled = !taskLine.startsWith('#')
      while (taskLine.startsWith('#')) taskLine = taskLine.slice(1).trim()
      if (!taskLine || /^[A-Za-z_][A-Za-z0-9_]*=/.test(taskLine)) return []

      const scheduleFieldCount = taskLine.startsWith('@') ? 1 : 5
      const pattern =
        scheduleFieldCount === 1
          ? /^(\S+)\s+(.+)$/
          : /^(\S+\s+\S+\s+\S+\s+\S+\s+\S+)\s+(.+)$/
      const match = taskLine.match(pattern)
      if (!match) return []

      let schedule: CronRule
      try {
        schedule = parseSchedule(match[1])
      } catch {
        if (!enabled) return []
        throw new Error(`Invalid cron entry on line ${i + 1}: ${line}`)
      }

      return [
        {
          id: `${owner.username}-${i}`,
          enabled,
          owner,
          schedule,
          commandLine: match[2],
          source: line,
        },
      ]
    })
  }

  async function loadUserCrontab(user: CronUser): Promise<Crontab> {
    const command = isAdmin.value
      ? ['crontab', '-u', user.username, '-l']
      : ['crontab', '-l']
    const options = isAdmin.value
      ? { superuser: 'require' as const }
      : undefined
    const source = await window.cockpit.spawn(command, options)
    return {
      owner: user,
      source,
      tasks: parseTasks(user, source),
    }
  }

  function formatTaskLine(task: CronTask | CronTaskDraft): string {
    const schedule =
      task.schedule?.kind === 'special'
        ? task.schedule.expression
        : task.schedule?.kind === 'fields'
          ? Object.values(task.schedule.fields).join(' ')
          : ''
    const prefix = task.enabled ? '' : '# '
    return `${prefix}${schedule} ${task.commandLine.trim()}`
  }

  function ensureTrailingNewline(source: string): string {
    if (!source) return ''
    return source.endsWith('\n') ? source : `${source}\n`
  }

  function getUserSource(username: string): string {
    return (
      cronTabs.value.find((tab) => tab.owner.username === username)?.source ??
      ''
    )
  }

  function appendTaskLine(source: string, line: string): string {
    const base = ensureTrailingNewline(source)
    return `${base}${line}\n`
  }

  function replaceTaskLine(
    source: string,
    originalLine: string,
    newLine: string,
  ): string {
    const lines = source.split(/\r?\n/)
    const idx = lines.findIndex((line) => line === originalLine)
    if (idx === -1) return appendTaskLine(source, newLine)
    lines[idx] = newLine
    return ensureTrailingNewline(lines.join('\n'))
  }

  function removeTaskLine(source: string, originalLine: string): string {
    const lines = source.split(/\r?\n/)
    const idx = lines.findIndex((line) => line === originalLine)
    if (idx !== -1) lines.splice(idx, 1)
    const joined = lines.join('\n').replace(/\n+$/, '')
    return joined ? `${joined}\n` : ''
  }

  async function writeUserCrontab(owner: CronUser, source: string) {
    const command = isAdmin.value
      ? ['crontab', '-u', owner.username, '-']
      : ['crontab', '-']
    const options = isAdmin.value
      ? { superuser: 'require' as const }
      : undefined
    await window.cockpit.spawn(command, options).input(source)
  }

  function remove(task: CronTask) {
    const currentSource = getUserSource(task.owner.username)
    pendingWrites.value = [
      {
        owner: task.owner,
        source: removeTaskLine(currentSource, task.source),
      },
    ]
  }

  function save(task: CronTask | CronTaskDraft) {
    if (!task.owner || !task.schedule) return
    const newLine = formatTaskLine(task)
    const isEdit = 'source' in task

    if (!isEdit) {
      const targetSource = getUserSource(task.owner.username)
      pendingWrites.value = [
        {
          owner: task.owner,
          source: appendTaskLine(targetSource, newLine),
        },
      ]
      return
    }

    const originalTask =
      currentTask.value?.mode === 'edit' ? currentTask.value.task : task
    const oldOwner = originalTask.owner

    if (oldOwner.username === task.owner.username) {
      const currentSource = getUserSource(task.owner.username)
      pendingWrites.value = [
        {
          owner: task.owner,
          source: replaceTaskLine(currentSource, originalTask.source, newLine),
        },
      ]
      return
    }

    const oldSource = getUserSource(oldOwner.username)
    const newSource = getUserSource(task.owner.username)
    pendingWrites.value = [
      {
        owner: oldOwner,
        source: removeTaskLine(oldSource, originalTask.source),
      },
      {
        owner: task.owner,
        source: appendTaskLine(newSource, newLine),
      },
    ]
  }

  watch(pendingWrites, async (writes) => {
    if (writes.length === 0) return

    isSaving.value = true
    saveError.value = null
    saveSuccess.value = null

    try {
      for (const write of writes) {
        await writeUserCrontab(write.owner, write.source)
      }
      currentTask.value = null
      saveSuccess.value = 'Crontab saved successfully'
      await refreshUsers()
    } catch (caught: unknown) {
      saveError.value =
        caught instanceof Error ? caught.message : String(caught)
      console.error('Could not save crontab', caught)
    } finally {
      pendingWrites.value = []
      isSaving.value = false
    }
  })

  watch(
    [selectedUser, usersWithCronJobs],
    async ([user, users], _previousValues, onCleanup) => {
      let stale = false
      onCleanup(() => {
        stale = true
      })

      const targetUsers = user ? [user] : users

      cronTabs.value = []
      if (targetUsers.length === 0) return

      const results = await Promise.allSettled(targetUsers.map(loadUserCrontab))
      if (stale) return

      cronTabs.value = results.flatMap((result) => {
        if (result.status === 'fulfilled') return [result.value]

        console.error('Could not load user crontab', result.reason)
        return []
      })
    },
    { immediate: true },
  )

  return {
    cronTasks,
    currentTask,
    selectedUser,
    query,
    sortCriteria,
    totalCount,
    isSaving,
    saveError,
    saveSuccess,
    remove,
    save,
  }
})

export function useCronJobs() {
  return useSharedCronJobs()
}
