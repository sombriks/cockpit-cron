# Architecture

Quick guide to reading and writing application code in this project.

## Reactivity

This application follows the STORE pattern: STate-ORiented rEactivity.

Don't think primarily in terms of actions. Actions are mostly event ingress
and side effects. Instead, think about state and its derivations. Events
trigger state changes, but the desired state is what matters most.

Vue 3 offers powerful reactivity primitives, such as `ref()` and `reactive()`
for state, `computed()` for derived state, and `watch()` for side effects.

## Event ingress and side effects

Event ingress and side effects are discrete, ephemeral changes over time.

An event enters the system when it changes a boundary state, which in turn
updates any derived state.

For example, user input changes the `password` state, which then updates the
`validPassword` state.

A side effect occurs when a change in derived state is observed and causes an
event outside the state graph. For example, when the user changes the _theme_,
an effect can observe the reactive theme value and persist it.

Side effects may trigger new event ingress.

## Composables

Composables are reusable pieces of reactive state. They can share state across
components and controls.

## Components

A component is a Vue single-file component responsible for major behaviors.
Components present and coordinate distinct states, and are built from controls
and elements. They can coordinate an entire workflow and observe side effects.

## Controls

A control handles exactly one well-defined state, either internal or shared
through a composable. It can change the state it manages and emit relevant side
effects.

## Elements

An element is the smallest UI piece. It primarily presents state and may emit
minor side effects. Unlike a control, an element does not change the value it
presents.
