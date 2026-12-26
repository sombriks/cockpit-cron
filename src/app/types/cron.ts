export interface CronUser {
  username: string
  uid: number
}

export interface CronScheduleFields {
  minute: string
  hour: string
  dayOfMonth: string
  month: string
  dayOfWeek: string
}

export const cronSpecialSchedules = [
  { label: 'At startup', value: '@reboot', simple: true },
  { label: 'Hourly', value: '@hourly', simple: true },
  { label: 'Daily', value: '@daily', simple: true },
  { label: 'Weekly', value: '@weekly', simple: true },
  { label: 'Monthly', value: '@monthly', simple: true },
  { label: 'Yearly', value: '@yearly', simple: true },
  { label: 'Annually', value: '@annually', simple: false },
  { label: 'Midnight', value: '@midnight', simple: false },
] as const

export type CronSpecialSchedule =
  (typeof cronSpecialSchedules)[number]['value']

export interface CronScheduleOption {
  label: string
  value: CronSpecialSchedule
}

export const simpleScheduleOptions: CronScheduleOption[] =
  cronSpecialSchedules
    .filter((schedule) => schedule.simple)
    .map(({ label, value }) => ({ label, value }))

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
