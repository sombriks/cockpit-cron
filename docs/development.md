# Development

The opinionated way this project is arranged and how to grow it is described 
here.

## Initial setup

```bash
# on project root
#cd ..
mkdir -p src/{app,config,infra,public,types}
touch src/app/main.ts
touch src/app/index.html
touch src/config/vite.config.ts
touch src/tsconfig.json
touch src/types/cockpit.d.ts
touch src/public/manifest.json
touch src/infra/build.spec
touch src/infra/dev.js
touch src/infra/clean.js
touch src/infra/prepare-manifest.js
echo '26' > .nvmrc
echo '{}' > package.json
rm -f package-lock.json
rm -rf node_modules
npm pkg set type=module version=0.0.1 name=my-cockpit-starter-vue
npm pkg set 'scripts.predev=node src/infra/prepare-manifest.js' \
  'scripts.prebuild=node src/infra/prepare-manifest.js'
npm pkg set 'scripts.dev=node src/infra/dev.js'
npm pkg set 'scripts.build=vite build --config src/config/vite.config.ts'
npm pkg set 'scripts.clean=node src/infra/clean.js'
npm pkg set 'scripts.format=prettier --write src/app'
npm pkg set 'scripts.type-check=vue-tsc --noEmit --project src/tsconfig.json'
npm i vue @patternfly/patternfly @vue-patternfly/core
npm i -D vite @vitejs/plugin-vue prettier typescript vue-tsc @types/node
npm pkg set --json 'prettier.semi=false' 'prettier.useTabs=false' \
  'prettier.tabWidth=2' 'prettier.singleQuote=true'
npm pkg set 'engines.node=>=26'
node src/infra/prepare-manifest.js
```

See [Cockpit API usage](cockpit-api.md) for an example of calling Cockpit APIs
from a Vue component.
