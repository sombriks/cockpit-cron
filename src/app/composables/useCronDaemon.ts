import { createGlobalState } from '@vueuse/core'
import { computed, ref } from 'vue'
import { useCockpitCommand } from './useCockpitCommand'

type CronService = 'cron' | 'crond'
type DetectedService = CronService | 'unknown'

export interface ServiceState {
  name: CronService
  running: boolean
}

const useSharedCronDaemon = createGlobalState(() => {
  const interval = ref(30_000)
  const refreshToken = ref(0)
  const cronCommand = computed(() => {
    refreshToken.value
    return [
      'systemctl',
      'show',
      '--property=LoadState',
      '--property=ActiveState',
      '--value',
      'cron',
    ]
  })
  const crondCommand = computed(() => {
    refreshToken.value
    return [
      'systemctl',
      'show',
      '--property=LoadState',
      '--property=ActiveState',
      '--value',
      'crond',
    ]
  })

  const cron = useCockpitCommand(cronCommand)
  const crond = useCockpitCommand(crondCommand)

  const cronState = computed<ServiceState | null>(() => {
    if (cron.error.value || !cron.data.value) return null

    const [loadState, activeState] = cron.data.value.trim().split(/\s+/)
    return loadState === 'loaded'
      ? { name: 'cron', running: activeState === 'active' }
      : null
  })

  const crondState = computed<ServiceState | null>(() => {
    if (crond.error.value || !crond.data.value) return null

    const [loadState, activeState] = crond.data.value.trim().split(/\s+/)
    return loadState === 'loaded'
      ? { name: 'crond', running: activeState === 'active' }
      : null
  })

  const detectedState = computed(() => cronState.value ?? crondState.value)
  const running = computed(() => detectedState.value?.running ?? false)
  const name = computed<DetectedService>(
    () => detectedState.value?.name ?? 'unknown',
  )

  function refresh(): void {
    if (cron.isLoading.value || crond.isLoading.value) return
    refreshToken.value += 1
  }

  return { running, name, interval, refresh }
})

export function useCronDaemon() {
  return useSharedCronDaemon()
}
