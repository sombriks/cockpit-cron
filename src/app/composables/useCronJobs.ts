import { computed, ref, watch } from 'vue'
import { createGlobalState, refDebounced } from '@vueuse/core'
import { type CronUser, useCronUsers } from './useCronUsers'

export interface CronScheduleFields {
  minute: string
  hour: string
  dayOfMonth: string
  month: string
  dayOfWeek: string
}

export type CronSpecialSchedule =
  | '@reboot'
  | '@yearly'
  | '@annually'
  | '@monthly'
  | '@weekly'
  | '@daily'
  | '@midnight'
  | '@hourly'

export type CronRule =
  | { kind: 'fields'; fields: CronScheduleFields }
  | { kind: 'special'; expression: CronSpecialSchedule }

export type CronRuleDraft =
  | { kind: 'fields'; fields: CronScheduleFields }
  | { kind: 'special'; expression: CronSpecialSchedule | '' }
  | null

export interface CronTask {
  id: string
  owner: CronUser
  enabled: boolean
  commandLine: string
  schedule: CronRule
  source: string
}

export interface CronTaskDraft {
  owner: CronUser | null
  enabled: boolean
  commandLine: string
  schedule: CronRuleDraft
}

export type CurrentTask =
  | { mode: 'edit'; task: CronTask }
  | { mode: 'create'; task: CronTaskDraft }
  | null

export interface Crontab {
  owner: CronUser
  source: string
  tasks: CronTask[]
}

export interface JobSortCriteria {
  field: string
  direction: 'asc' | 'desc'
}

const useSharedCronJobs = createGlobalState(() => {
  const cronTabs = ref<Crontab[]>([])
  const currentTask = ref<CurrentTask>(null)
  const selectedUser = ref<CronUser | null>(null)
  const query = ref('')
  const debouncedQuery = refDebounced(query, 300)
  const sortCriteria = ref<JobSortCriteria | null>(null)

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

  const { isAdmin, usersWithCronJobs } = useCronUsers()

  function parseSchedule(schedule: string): CronRule {
    const normalizedSchedule = schedule.trim()
    const specialSchedules: CronSpecialSchedule[] = [
      '@reboot',
      '@yearly',
      '@annually',
      '@monthly',
      '@weekly',
      '@daily',
      '@midnight',
      '@hourly',
    ]

    if (specialSchedules.includes(normalizedSchedule as CronSpecialSchedule)) {
      return {
        kind: 'special',
        expression: normalizedSchedule as CronSpecialSchedule,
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

  function remove(task: CronTask) {
    // TODO remove from user contab, save it and reload all cron tabs again
    console.log('remove', task)
  }

  function save(task: CronTask|CronTaskDraft) {
    // TODO save new or update task from user contab, save it and reload all crontabs again
    console.log('save', task)
    console.log('cron tabs', cronTabs.value)
  }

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
    remove,
    save,
  }
})

export function useCronJobs() {
  return useSharedCronJobs()
}
