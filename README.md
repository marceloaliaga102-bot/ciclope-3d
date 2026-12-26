# Cíclope 3D — Proyectado

Juego de acción 3D en el navegador: controlas a un cíclope con rayo ocular, destruyes robots gigantes y edificios en llamas, mejoras tu equipo y avanzas por 10 niveles con jefes finales.

![Vista previa de Cíclope 3D](docs/preview.jpg)

## Demo

- **Jugar en línea:** [ciclope-3d.vercel.app](https://ciclope-3d.vercel.app)
- **Repositorio:** [github.com/marceloaliaga102-bot/ciclope-3d](https://github.com/marceloaliaga102-bot/ciclope-3d)

## Controles

| Acción | Control |
| --- | --- |
| Moverse a izquierda / derecha | `A` / `D` o flechas `←` / `→` |
| Apuntar | Mover el ratón |
| Disparar el rayo | Mantener clic izquierdo o `F` |
| Saltar | `Espacio` |
| Súper Láser | `Q` o el botón circular de la esquina |
| Silenciar / reactivar la música | `M` |
| Pausa y ajustes | `Esc` |

## Características

- Escena 3D en tiempo real con Three.js: ciudad en llamas, robots gigantes, jefes, meteoros, partículas y explosiones.
- 10 niveles con dificultad progresiva y jefes temáticos.
- Tienda con tres líneas de mejora: **Rayo**, **Capacidad Ocular** y **Refrigeración Súper Láser**.
- Cuatro presets de calidad gráfica: Bajo, Medio, Alto y Ultra.
- Música de fondo de YouTube en bucle, efectos de sonido generados con Web Audio y opción de cargar audio local.
- Progreso, saldo y ajustes guardados en `localStorage`.
- Interfaz responsive con pantalla de bienvenida, menú de niveles, tienda, ajustes y pantallas de victoria/derrota.

## Tecnología

- [React 19](https://react.dev/) + [Vite 8](https://vite.dev/) + TypeScript
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Three.js 0.169](https://threejs.org/) (cargado mediante import map desde unpkg dentro del juego)
- [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference)

## Desarrollo local

Requisitos: Node.js 20.19+ (recomendado 22 o superior) y npm.

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

### Scripts disponibles

| Script | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo en el puerto 3000 |
| `npm run build` | Compila la aplicación en `dist/` |
| `npm run preview` | Sirve la compilación de producción |
| `npm run lint` | Comprueba tipos con TypeScript (`tsc --noEmit`) |

## Estructura

```text
.
├── public/
│   ├── ciclope_3d.html   # Juego 3D completo (HTML + CSS + JS + Three.js)
│   └── favicon.svg
├── src/
│   ├── App.tsx           # Contenedor a pantalla completa del juego
│   ├── main.tsx
│   └── index.css
├── index.html            # Metadatos y punto de entrada de Vite
├── vercel.json           # Configuración de despliegue en Vercel
└── vite.config.ts
```

## Despliegue

El proyecto está listo para Vercel (framework Vite, salida en `dist/`). Cualquier push a `main` puede desplegar automáticamente si el proyecto de Vercel está conectado al repositorio.

Para desplegar manualmente con la CLI de Vercel:

```bash
npm i -g vercel
vercel --prod
```

## Notas

- El juego necesita conexión a internet para cargar Three.js desde unpkg y la música desde YouTube.
- Si YouTube no está disponible, puedes cargar un archivo de audio local desde **Ajustes → Cargar audio local**.
- También se puede abrir `public/ciclope_3d.html` directamente, aunque la forma recomendada es usar la aplicación o la demo en línea.
