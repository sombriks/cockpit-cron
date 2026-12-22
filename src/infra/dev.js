import { readFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'vite'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const packageJson = JSON.parse(
  await readFile(resolve(projectRoot, 'package.json'), 'utf8'),
)

if (!packageJson.name) {
  throw new Error('The package.json must define a package name')
}

const outDir = resolve(
  homedir(),
  '.local/share/cockpit',
  packageJson.name,
)

const watcher = await build({
  configFile: resolve(projectRoot, 'src/config/vite.config.ts'),
  build: {
    outDir,
    watch: {},
  },
})

watcher.on('event', (event) => {
  if (event.code === 'ERROR') {
    console.error(event.error)
  }
})
