interface CockpitApi {
  gettext(message: string): string
  spawn(command: string[]): PromiseLike<string>
}

declare global {
  interface Window {
    cockpit: CockpitApi
  }
}

export {}
