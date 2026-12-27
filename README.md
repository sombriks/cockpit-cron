# [Cockpit Cron][repo1]

[![Node.js CI](https://github.com/sombriks/cockpit-cron/actions/workflows/node.js.yml/badge.svg)](https://github.com/sombriks/cockpit-cron/actions/workflows/node.js.yml)



Sample cron admin tool

[repo1]: https://github.com/sombriks/cockpit-cron

---

## [my-cockpit-starter-vue][repo]

[repo]: https://github.com/sombriks/my-cockpit-starter-vue

Starter project for [Cockpit][cockpit] plugins written in [vue][vue]

[cockpit]: https://cockpit-project.org/
[vue]: https://vuejs.org/

## What is Cockpit

It's the best way to manage your Linux server over a web interface.

## What is Vue

Vue is a progressive JavaScript framework for building user interfaces.

## How to use this template

Clone it:

```bash
git clone https://github.com/sombriks/my-cockpit-starter-vue.git your-plugin-name
cd your-plugin-name
```

Run the rename script, the project folder will be the plugin folder in the 
cockpit installation:

```bash
npm pkg set name=cockpit-cron
npm i
```

Set the description, it will be used as menu entry in the cockpit web console: 

```bash
npm pkg set 'description=Cron'
```

Then you're good to get started!

## Requirements

- A Linux box with a working, running cockpit installation
- Node.js 26 LTS and npm installed
- Write permissions on `~/.local/share/cockpit/`

## How to run

First, start your cockpit instance:

```bash
sudo systemctl start cockpit
```

The spin up the dev watcher:

```bash
npm run dev
```

Finally, go to your cockpit instance at `http://localhost:9090`.

See the [docs][docs] folder for more details.

[docs]: docs/cockpit-api.md

## Noteworthy

Thanks the previous work done by contributors in:

- [Official Starter Kit][starter-kit]
- [The Patternfly design system][patternfly]
- [Vue Patternfly components][vue-patternfly]
- [The vueUse composables collection][vueuse]
- [vue][vue], [vite][vite], [prettier][prettier] and [node][node]

[starter-kit]: https://github.com/cockpit-project/starter-kit
[patternfly]: https://github.com/patternfly/patternfly
[vue-patternfly]: https://github.com/mtorromeo/vue-patternfly
[vueuse]: https://vueuse.org/
[vite]: https://vitejs.dev/
[prettier]: https://prettier.io/
[node]: https://nodejs.org/
