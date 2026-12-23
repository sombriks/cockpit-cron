import { computed, ref } from 'vue'

type CronService = 'cron' | 'crond'
type DetectedService = CronService | 'unknown'

const detectedService = ref<DetectedService>('unknown')
const active = ref(false)
const interval = ref(30_000)

const running = computed(() => active.value)
const name = computed(() => detectedService.value)

async function getServiceState(service: CronService): Promise<boolean | null> {
  try {
    const loadState = await window.cockpit.spawn([
      'systemctl',
      'show',
      '--property=LoadState',
      '--value',
      service,
    ])

    if (loadState.trim() !== 'loaded') {
      return null
    }

    const activeState = await window.cockpit.spawn([
      'systemctl',
      'show',
      '--property=ActiveState',
      '--value',
      service,
    ])

    return activeState.trim() === 'active'
  } catch {
    return null
  }
}

async function refresh(): Promise<void> {
  const cronState = await getServiceState('cron')
  const crondState = await getServiceState('crond')

  if (cronState !== null) {
    detectedService.value = 'cron'
    active.value = cronState
  } else if (crondState !== null) {
    detectedService.value = 'crond'
    active.value = crondState
  } else {
    detectedService.value = 'unknown'
    active.value = false
  }
}

export function useCronDaemon() {
  return {
    running,
    name,
    interval,
    refresh,
  }
}
