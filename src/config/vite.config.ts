import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

const projectRoot = fileURLToPath(new URL('../../', import.meta.url))
const appRoot = resolve(projectRoot, 'src', 'app')
const publicRoot = resolve(projectRoot, 'src', 'public')
const distRoot = resolve(projectRoot, 'dist')

export default defineConfig({
  base: './',
  root: appRoot,
  envDir: projectRoot,
  publicDir: publicRoot,
  plugins: [vue()],
  build: {
    outDir: distRoot,
    emptyOutDir: true,
  },
})
