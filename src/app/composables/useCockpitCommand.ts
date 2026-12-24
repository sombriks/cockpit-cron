import { ref, toValue, watch } from 'vue'
import type { MaybeRefOrGetter, Ref } from 'vue'

async function runCommand(
  command: string[],
  options: CockpitSpawnOptions,
  data: Ref<string | null>,
  isLoading: Ref<boolean>,
  error: Ref<unknown>,
): Promise<void> {
  if (command.length === 0) {
    data.value = null
    error.value = 'Command must not be empty'
    isLoading.value = false
    return
  }

  isLoading.value = true
  error.value = null

  try {
    data.value = await window.cockpit.spawn(command, options)
  } catch (caught: unknown) {
    error.value = caught
  } finally {
    isLoading.value = false
  }
}

export function useCockpitCommand(
  command: MaybeRefOrGetter<string[]> = ref<string[]>([]),
  options: MaybeRefOrGetter<CockpitSpawnOptions> = ref<CockpitSpawnOptions>({}),
) {
  const data = ref<string | null>(null)
  const isLoading = ref(false)
  const error = ref<unknown>(null)

  watch(
    [() => toValue(command), () => toValue(options)],
    ([nextCommand, nextOptions]) => {
      void runCommand(nextCommand, nextOptions, data, isLoading, error)
    },
    { immediate: true },
  )

  return {
    command,
    options,
    data,
    isLoading,
    error,
  }
}
