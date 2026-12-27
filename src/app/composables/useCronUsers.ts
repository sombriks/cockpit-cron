import { computed, ref } from 'vue'
import { createGlobalState } from '@vueuse/core'
import listCronUsersScript from '../assets/list-cron-users.sh?raw'
import { cronSpecialSchedules, type CronUser } from '../types/cron'

function parseCronUsers(output: string) {
  const eligibleUsers: CronUser[] = []
  const usersWithCronJobs: CronUser[] = []

  for (const line of output.split(/\r?\n/).filter(Boolean)) {
    const [username, uid, hasJobs] = line.split('\t')
    const user = { username, uid: Number(uid) }

    if (!user.username || !Number.isInteger(user.uid)) continue

    eligibleUsers.push(user)
    if (hasJobs === '1') usersWithCronJobs.push(user)
  }

  return { eligibleUsers, usersWithCronJobs }
}

function hasCronJobs(crontab: string): boolean {
  return crontab.split(/\r?\n/).some((line) => {
    let entry = line.trim()

    if (entry.startsWith('#')) entry = entry.slice(1).trim()
    if (!entry || /^[A-Za-z_][A-Za-z0-9_]*=/.test(entry)) return false

    const scheduleName = entry.split(/\s+/, 1)[0]
    if (
      cronSpecialSchedules.some(
        (schedule) => schedule.value === scheduleName,
      ) &&
      entry.split(/\s+/).length > 1
    ) {
      return true
    }

    const fields = entry.split(/\s+/)
    const [minute, hour, dayOfMonth, month, dayOfWeek] = fields

    return (
      fields.length >= 6 &&
      /^[0-9*/,-]+$/.test(minute) &&
      /^[0-9*/,-]+$/.test(hour) &&
      /^[0-9*/,-]+$/.test(dayOfMonth) &&
      /^[A-Za-z0-9*/,-]+$/.test(month) &&
      /^[A-Za-z0-9*/,-]+$/.test(dayOfWeek)
    )
  })
}

const useSharedCronUsers = createGlobalState(() => {
  const cronUsersSource = ref<CronUser[]>([])
  const eligibleUsersSource = ref<CronUser[]>([])
  const currentUserSource = ref<CronUser | null>(null)
  const adminAllowed = ref(false)
  const permission = window.cockpit.permission({ admin: true })

  function refreshAdminPermission(): void {
    adminAllowed.value = permission.allowed === true
    if (currentUserSource.value) void loadUsersWithCronJobs()
  }

  async function loadUsersWithCronJobs(): Promise<void> {
    if (adminAllowed.value) {
      const output = await window.cockpit.spawn(
        ['/bin/sh', '-c', listCronUsersScript],
        { superuser: 'require' },
      )
      const userLists = parseCronUsers(output)
      eligibleUsersSource.value = userLists.eligibleUsers
      cronUsersSource.value = userLists.usersWithCronJobs
      return
    }

    if (!currentUserSource.value) {
      eligibleUsersSource.value = []
      cronUsersSource.value = []
      return
    }

    eligibleUsersSource.value = [currentUserSource.value]
    try {
      const crontab = await window.cockpit.spawn(['crontab', '-l'])
      cronUsersSource.value = hasCronJobs(crontab)
        ? [currentUserSource.value]
        : []
    } catch {
      cronUsersSource.value = []
    }
  }

  async function refresh(): Promise<void> {
    await window.cockpit.init()
    currentUserSource.value = {
      username: window.cockpit.info.user.name,
      uid: window.cockpit.info.user.uid,
    }
    adminAllowed.value = permission.allowed === true
    await loadUsersWithCronJobs()
  }

  permission.addEventListener('changed', refreshAdminPermission)
  refreshAdminPermission()

  const currentUser = computed(() => currentUserSource.value)
  const isAdmin = computed(() => adminAllowed.value)
  const usersWithCronJobs = computed(() => cronUsersSource.value)
  const eligibleUsers = computed(() => eligibleUsersSource.value)

  return { currentUser, usersWithCronJobs, eligibleUsers, isAdmin, refresh }
})

export function useCronUsers() {
  return useSharedCronUsers()
}
