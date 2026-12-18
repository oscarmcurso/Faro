# AGENTS.md

Este es el manual que hay que leer antes de cada tarea en este repositorio.

## Qué es Jonas

Jonas es el design system de Coral, una app de salud. Cada persona entra en su portal y ve sus recetas y la medicación que tiene que tomar, los análisis y chequeos del año y sus citas (por ejemplo, con el dentista). También puede grabar sus consultas y tomar notas, hablar con un agente de IA sobre cómo se siente y ponerse objetivos de revisiones al año (vista, dientes, medicina general), con un panel de datos y métricas para seguirlo todo.

Jonas reúne los fundamentos de diseño, los componentes y los patrones con los que se construye la interfaz de Coral, para que todas las pantallas se vean y se comporten igual. Este repositorio se llama `Faro`.

El detalle de qué se va a construir y en qué estado está el proyecto está en el `README.md`.

## Tecnología

- **React con TypeScript** para los componentes.
- **Vite** como herramienta de desarrollo y construcción.
- **Tailwind** para los estilos.
- **Tabler Icons** para los iconos.
- **Ninguna librería de componentes.** Los componentes se crean desde cero. No se instalan librerías como Material UI, Chakra, Ant Design, Radix, shadcn/ui o similares.

## Cómo trabajamos

- **Idioma**: todo en español. Esto incluye las respuestas, las explicaciones, los mensajes de commit y las descripciones de las PR.
- **Ramas y PR**: a partir de ahora, todo cambio se hace siempre en una rama y se entrega con una PR (pull request). No se sube nada directamente a `main`.
- **Explicar los cambios sin jerga**: cada cambio se explica con palabras sencillas, como se lo contarías a alguien que no programa. Si hay que usar un término técnico, se explica en una frase.
- **Dependencias**: si un cambio modifica `package.json`, `package-lock.json` se actualiza en la misma PR.
