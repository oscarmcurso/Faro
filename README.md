# Jonas

**Jonas** es el design system de **Coral**, una app de salud. Este repositorio (`Faro`) es su casa: aquí se diseñan, construyen y documentan los componentes con los que se monta la interfaz de Coral.

> **Estado: fase inicial.** El proyecto acaba de arrancar. Todavía no hay componentes publicados; este documento describe qué queremos construir y hacia dónde vamos.

## Qué es Coral

Coral es una app de salud en la que cada persona entra en su propio portal y tiene toda su información médica en un solo sitio:

- **Recetas y medicación**: qué le han recetado y qué tiene que tomar.
- **Análisis y chequeos**: los que se ha hecho a lo largo del año.
- **Citas**: las próximas y las pasadas, por ejemplo con el dentista.
- **Consultas grabadas y notas**: puede grabar sus consultas y tomar notas para no perder nada de lo que se habló.
- **Agente de IA**: una conversación para contar cómo se siente.
- **Objetivos de revisiones al año**: por ejemplo, vista, dientes y medicina general, para ir cumpliéndolos.
- **Panel de datos y métricas**: una vista para seguir todo lo anterior de un vistazo.

## Qué es Jonas

Jonas es la librería de componentes y las reglas de diseño de Coral. Su objetivo es que todas las pantallas de la app se vean, se comporten y se sientan igual, y que construir una pantalla nueva sea rápido y consistente.

Jonas reúne:

- **Fundamentos de diseño**: color, tipografía, espaciado y otros valores base del sistema.
- **Componentes de interfaz** reutilizables y documentados.
- **Patrones** para las situaciones que se repiten en Coral (listas, formularios, paneles, etc.).
- **Documentación viva** de cada pieza, con ejemplos que se pueden ver y probar.

## Para quién es

- **Equipo de diseño**: una referencia única y actualizada de cómo es Coral.
- **Equipo de desarrollo**: componentes listos para usar, para no reinventar cada botón o formulario.
- **Producto y contenido**: un lugar donde ver qué piezas existen antes de proponer pantallas nuevas.

Quienes usan Coral no interactúan con Jonas directamente, pero lo notan en una app clara, coherente y fácil de usar.

## Qué vamos a construir

Jonas se construirá por etapas, empezando por lo básico y creciendo con las necesidades de Coral:

1. **Fundamentos**: colores, tipografía, espaciado y demás valores base.
2. **Componentes básicos**: botones, campos de texto, selectores, tarjetas, avisos y similares.
3. **Componentes de Coral**: piezas pensadas para las áreas de la app, como:
   - Recetas y medicación
   - Análisis y chequeos
   - Citas
   - Grabación de consultas y notas
   - Conversación con el agente de IA
   - Objetivos de revisiones anuales
   - Panel de datos y métricas
4. **Documentación y ejemplos** de todo lo anterior.

## Tecnologías

- [React](https://react.dev/) para los componentes.
- [Vite](https://vite.dev/) como herramienta de desarrollo y construcción.
- [Storybook](https://storybook.js.org/) para documentar y probar los componentes de forma aislada.

## Puesta en marcha

Requisitos:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/) LTS, versión 22.12 o superior

Cuando el proyecto esté inicializado, los pasos serán:

```bash
git clone https://github.com/oscarmcurso/Faro.git
cd Faro
npm install
npm run storybook
```

> Estos comandos se confirmarán y ajustarán cuando se cree la configuración inicial del proyecto.

## Estado del proyecto

| Área | Estado |
| --- | --- |
| Definición del proyecto | En curso |
| Fundamentos de diseño | Pendiente |
| Componentes básicos | Pendiente |
| Componentes de Coral | Pendiente |
| Documentación en Storybook | Pendiente |

## Contribuir

El proyecto está en fase inicial y las normas de contribución se definirán más adelante. Mientras tanto, cualquier propuesta o idea es bienvenida a través de los issues del repositorio.
