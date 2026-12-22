# Cockpit API

The Cockpit JavaScript API is available globally as `window.cockpit`. The
starter loads it from `../base1/cockpit.js` in `src/app/index.html`. Local
TypeScript declarations for the APIs used by this starter are in
`src/types/cockpit.d.ts`.

## Running a command

`cockpit.spawn()` runs a command on the Cockpit host. Pass the executable and
its arguments as an array rather than constructing a shell command string:

```ts
const output = await window.cockpit.spawn(['uname', '-a'])
```

The starter's `src/app/App.vue` runs this example when the page loads, displays
the output, reports failures, and provides a button to run it again. Commands
run with the permissions of the current Cockpit session.

## Common API areas

- `cockpit.spawn()` and `cockpit.script()` run processes or shell scripts.
- `cockpit.file()` reads and writes files on the Cockpit host.
- `cockpit.dbus()` communicates with D-Bus services.
- `cockpit.channel()` provides lower-level communication channels.
- `cockpit.user()` and `cockpit.info` expose user and system information.
- `cockpit.location` provides navigation and URL state.
- `cockpit.permission()` checks authorization.
- `cockpit.gettext()`, `cockpit.translate()`, and formatting helpers support
  localization and display formatting.

The local declaration file currently types `gettext()` and the `spawn()` form
used by the example. Add other API signatures there as the application starts
using them, so the declarations stay aligned with actual Cockpit API usage.

## Official documentation

- [Cockpit JavaScript API](https://docs.cockpit-project.org/cockpit-guide/latest/guide/api-cockpit.html)
- [Spawning processes with `cockpit.spawn()`](https://docs.cockpit-project.org/cockpit-guide/latest/guide/cockpit-spawn.html)
