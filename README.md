# React + Vite

Plantilla modular para una SPA en React y TypeScript. El ejemplo consulta y filtra tareas con Axios, Zod, TanStack Query y Redux Toolkit.

## Empezar un proyecto

1. En GitHub, pulsa **Use this template** y crea tu repositorio.
2. Clónalo. Usa Node.js 22 LTS o 24 LTS y pnpm 10.34.10.
3. Instala las dependencias e inicia el proyecto.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

La aplicación escucha en el puerto `5173` por defecto.

## Arquitectura

```text
src/
  app/                 # Providers, store y estilos globales
  features/tasks/      # Contrato Zod, filtros Redux, consulta y vista
  components/ui/       # Componentes shadcn/ui
  lib/                 # Utilidades de UI
  shared/http/         # Cliente Axios común
public/tasks.json      # Datos del ejemplo
tests/                 # Pruebas de contrato y filtrado
```

La SPA consulta `public/tasks.json` para funcionar desde el primer arranque. Para conectar un backend, ajusta la URL en `src/features/tasks/api/task-queries.ts` y conserva el contrato Zod de la respuesta. TanStack Query administra las tareas que llegan por HTTP. Redux mantiene los filtros que controla el usuario.

`components.json` configura shadcn/ui. La plantilla incluye un botón y los tokens de Tailwind CSS 4. Puedes agregar un componente con `pnpm dlx shadcn@latest add input`.

## Tareas locales

| Comando              | Resultado                                                                            |
| -------------------- | ------------------------------------------------------------------------------------ |
| `pnpm format`        | Aplica Prettier                                                                      |
| `pnpm format:check`  | Verifica el formato                                                                  |
| `pnpm lint`          | Ejecuta ESLint con cero advertencias y reglas TypeScript, incluida `no-explicit-any` |
| `pnpm typecheck`     | Comprueba los tipos estrictos                                                        |
| `pnpm test`          | Ejecuta Vitest                                                                       |
| `pnpm test:coverage` | Produce `coverage/lcov.info`                                                         |
| `pnpm verify`        | Ejecuta formato, lint, tipos y pruebas                                               |
| `pnpm build`         | Genera el build de producción                                                        |

Lee [la guía de contribución](CONTRIBUTING.md) para las convenciones de ramas, commits y funciones.

## GitHub Actions y contenedor

En un repositorio privado de `DLabsPeru`, habilita `DESTINY_RUNNERS_ENABLED=true` en **Settings → Secrets and variables → Actions → Variables** y asigna acceso al grupo `destiny-peru-ci-cd` con etiquetas `self-hosted`, `Linux` y `X64`. Así, `main` y las etiquetas de release usan los servidores de DestinyLabs. Los PR y las plantillas públicas usan runners de GitHub. El runner de DestinyLabs necesita Docker con acceso al daemon, `curl` y `jq`. [Acceso a grupos de runners](https://docs.github.com/en/actions/how-tos/manage-runners/self-hosted-runners/manage-access).

Cada PR ejecuta `Calidad` y construye y prueba una imagen en `Contenedor`. El pipeline publica esa imagen en GHCR desde `main` con la etiqueta `edge`, y desde etiquetas semánticas como `v1.2.3` que apunten a un commit de la rama principal. Cada imagen publicada también lleva una etiqueta con el SHA. GHCR gestiona la visibilidad del paquete por separado. [Documentación de GHCR](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry).

Para probar el contenedor localmente:

```sh
docker build -t react-local .
docker run --rm -p 8080:8080 react-local
```

Adapta la entrega a tu plataforma usando la imagen de GHCR y una etiqueta de versión o su digest.

## SonarQube y Checkmarx One

Configura los servicios desde **Settings → Secrets and variables → Actions** del repositorio generado.

| Integración      | Variables                                 | Secretos                                                       |
| ---------------- | ----------------------------------------- | -------------------------------------------------------------- |
| SonarQube Server | `SONAR_ENABLED=true`, `SONAR_PROJECT_KEY` | `SONAR_HOST_URL`, `SONAR_TOKEN`                                |
| Checkmarx One    | `CHECKMARX_ENABLED=true`                  | `CX_BASE_URI`, `CX_TENANT`, `CX_CLIENT_ID`, `CX_CLIENT_SECRET` |

- SonarQube analiza `main`, importa LCOV y espera el Quality Gate. Crea el proyecto y permite al runner alcanzar la URL del servidor. [Acción oficial de SonarQube](https://github.com/SonarSource/sonarqube-scan-action).
- Checkmarx One ejecuta SAST y SCA en `main` y las etiquetas de release. Los umbrales de hallazgos altos y críticos se configuran en el workflow. [Acción oficial de Checkmarx](https://github.com/Checkmarx/ast-github-action).
- Los PR ejecutan las verificaciones sin credenciales de análisis. Al activar una integración, un error del servicio o de su política detiene la publicación del flujo que ejecuta el escaneo.

Los proyectos creados con **Use this template** deben configurar sus propios secretos, variables y reglas de rama.

## Licencia

[MIT](LICENSE).
