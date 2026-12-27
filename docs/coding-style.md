# Coding Style guidelines

1. Prettier will format everything
2. TypeScript type checks must pass
3. Vue componentes must use the setup syntax, never the options api
3.1. Imports must first import from npm, then from local modules
3.2. Imported composable must come after SFC imports, respecting item 3.1
3.3. Local type imports must come after composable imports, respecting item 3.1
4. Code should respect the 80-column limit whenever possible
