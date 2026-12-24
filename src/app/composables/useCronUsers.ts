import { computed, ref } from 'vue'
import { createGlobalState } from '@vueuse/core'
import listCronUsersScript from '../assets/list-cron-users.sh?raw'

export interface CronUser {
  username: string
  uid: number
}

function parseCronUsers(output: string): CronUser[] {
  return output
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => {
      const [username, uid] = line.split('\t')
      return { username, uid: Number(uid) }
    })
    .filter((user) => user.username && Number.isInteger(user.uid))
}

function hasCronJobs(crontab: string): boolean {
  return crontab.split(/\r?\n/).some((line) => {
    const trimmed = line.trim()
    return trimmed.length > 0 && !trimmed.startsWith('#') && !/^[A-Za-z_][A-Za-z0-9_]*=/.test(trimmed)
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
      cronUsersSource.value = parseCronUsers(output)
      return
    }

    if (!currentUserSource.value) {
      cronUsersSource.value = []
      return
    }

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
