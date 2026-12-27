# Coding Style guidelines

1. Prettier will format everything
2. TypeScript type checks must pass
3. Vue componentes must use the setup syntax, never the options api
3.1. Imports must first import from npm, then from local modules
3.2. Imported composable must come after SFC imports, respecting item 3.1
3.3. Local type imports must come after composable imports, respecting item 3.1
4. Code should respect the 80-column limit whenever possible
5. Type declarations must be placed at the top of the file, after all imports
6. Constants must be declared after all types
7. Vue defineEmits must come after all constants
8. Vue defineModels must come after all defineEmits
9. Vue defineProps must come after all defineModels
10. Vue refs must come after all defineProps
11. Properties from composables must come after all refs
12. Computed properties must come after all refs and before properties from 
    composables unless they depend on those properties from composables
13. Functions come after all computed and properties from composables
14. Effects (watch, onMounted and so on) come after all functions
