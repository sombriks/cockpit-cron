interface CockpitPermission {
  readonly allowed: boolean | null
  addEventListener(type: 'changed', listener: () => void): void
}

interface CockpitUserInfo {
  name: string
  uid: number
}

interface CockpitSpawn<T = string> extends PromiseLike<T> {
  input(message: string): CockpitSpawn<T>
}

interface CockpitApi {
  readonly info: { readonly user: CockpitUserInfo }
  gettext(message: string): string
  init(): PromiseLike<void>
  spawn(
    command: string[],
    options?: CockpitSpawnOptions,
  ): CockpitSpawn<string>
  permission(options?: { admin?: boolean; group?: string }): CockpitPermission
}

declare global {
  interface CockpitSpawnOptions {
    superuser?: 'require' | 'try'
  }

  interface Window {
    cockpit: CockpitApi
  }
}

export {}
