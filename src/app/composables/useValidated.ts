import type { MaybeRefOrGetter } from 'vue'
import { computed, readonly, ref, toValue, watch } from 'vue'

export type ValidationStatus =
  'default' | 'success' | 'info' | 'warning' | 'error'

export interface ValidationResult {
  status: Exclude<ValidationStatus, 'default'>
  message: string
}

export type ValidationRule<T> = (value: T) => ValidationResult | null

export function useValidated<T>(
  source: MaybeRefOrGetter<T>,
  rules: MaybeRefOrGetter<ValidationRule<T>[]>,
) {
  const touched = ref(false)

  const firstFailure = computed<ValidationResult | null>(() => {
    const value = toValue(source)
    for (const rule of toValue(rules)) {
      const result = rule(value)
      if (result) return result
    }
    return null
  })

  const valid = computed(() => firstFailure.value?.status !== 'error')

  const status = computed<ValidationStatus>(() => {
    if (!touched.value) return 'default'
    return firstFailure.value?.status ?? 'success'
  })

  const message = computed<string | null>(() => {
    if (!touched.value) return null
    return firstFailure.value?.message ?? null
  })

  watch(
    () => toValue(source),
    () => {
      touched.value = true
    },
  )

  function validate(): boolean {
    touched.value = true
    return valid.value
  }

  function reset(): void {
    touched.value = false
  }

  return {
    source,
    rules,
    valid,
    touched: readonly(touched),
    status,
    message,
    validate,
    reset,
  }
}
