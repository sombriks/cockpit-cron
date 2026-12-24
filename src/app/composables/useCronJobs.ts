import { ref } from 'vue'
import type { CronUser } from './useCronUsers'

export interface CronTask {}

const cronTasks = ref<CronTask[]>([])
const currentTask = ref<CronTask | null>(null)
const selectedUser = ref<CronUser | null>(null)
const query = ref('')

export function useCronJobs() {
  return { cronTasks, currentTask, selectedUser, query }
}
