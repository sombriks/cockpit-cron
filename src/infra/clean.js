import { readFileSync } from 'node:fs'
import { rm } from 'node:fs/promises'
import { homedir } from 'node:os'
import { basename, dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '../..')
const packageJson = JSON.parse(
  readFileSync(resolve(projectRoot, 'package.json'), 'utf8'),
)

if (
  !packageJson.name ||
  packageJson.name !== basename(packageJson.name) ||
  packageJson.name === '.' ||
  packageJson.name === '..'
) {
  throw new Error('The package.json name must be a single directory name')
}

const cockpitRoot = resolve(homedir(), '.local/share/cockpit')
const cockpitPackageDir = resolve(cockpitRoot, packageJson.name)

if (dirname(cockpitPackageDir) !== cockpitRoot) {
  throw new Error('The Cockpit package path is outside the user data directory')
}

await rm(resolve(projectRoot, 'dist'), { recursive: true, force: true })
await rm(cockpitPackageDir, { recursive: true, force: true })
