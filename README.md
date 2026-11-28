# Paideia Code

Sitio general de **Paideia Code**, construido con Docusaurus v3 y TypeScript.

## Requisitos

- Node.js >= 20
- npm

## Comandos

Ejecuta estos comandos desde la raíz del repositorio:

```bash
npm install        # instalar dependencias
npm run start      # servidor de desarrollo con recarga en vivo
npm run build      # generar el sitio estático en build/
npm run typecheck  # verificación de tipos TypeScript
npm run clear      # limpiar caché y archivos generados de Docusaurus
```

## Estructura y pilares

El orden acordado de los pilares es **Theory → POCs → Templates → Libraries → Projects**. Sus índices y contenidos viven en `docs/`:

```text
paideia-code.github.io/
├── docs/
│   ├── theory/                         # Fuente canónica de Theory
│   │   ├── guia/                       # Índice de Theory, guías y accesos de compatibilidad
│   │   ├── algoritmos-estructuras-datos/ # Algoritmos y estructuras de datos
│   │   ├── sistemas-operativos/        # Procesos, memoria, planificación y entrada/salida
│   │   ├── programacion-lenguajes/     # Lenguajes, ejecución, tipos de aplicaciones y herramientas
│   │   ├── datos-persistencia/         # Formatos, consultas, serialización y bases de datos
│   │   ├── redes-comunicacion/         # Redes y protocolos de comunicación
│   │   ├── diseno-arquitectura/        # Diseño y arquitectura
│   │   ├── testing-calidad/            # Testing y QA
│   │   ├── metodologias-practicas/     # Procesos y prácticas de trabajo
│   │   ├── despliegue/                 # Infraestructura, runtime, operación y proveedores cloud
│   │   └── libros/                     # Libros
│   ├── pocs/                           # Índice de POCs
│   ├── templates/                      # Índice de Templates
│   ├── libraries/                      # Índice de Libraries
│   └── projects/
│       └── paideia-code-site/          # Documentación del propio sitio
├── src/
│   ├── components/                     # Componentes propios del sitio
│   ├── theme/MDXComponents.tsx         # Registro global de componentes MDX
│   └── pages/
│       └── componentes-demo.mdx        # Demo en /componentes-demo
├── static/
└── docusaurus.config.ts
```

El índice de Theory se organiza por áreas: **Algoritmos y estructuras de datos → Sistemas operativos → Programación y lenguajes → Datos y persistencia → Redes y comunicación → Diseño y arquitectura → Testing y calidad → Metodologías y prácticas → Despliegue → Libros**. Cada área reúne sus conceptos y las tecnologías que permiten aplicarlos.

La navegación de Theory se genera desde las carpetas de `docs/theory`, mediante `sidebarsTheory.ts`. Cada `index.mdx` define el título de su sección con `title` y su orden con `sidebar_position`; `sidebar_label` permite dar otro nombre a la entrada lateral. Las páginas usan `sidebar_position` para ordenarse dentro de su carpeta.

`docs/theory/guia/index.mdx` es la portada pública de `/theory/`. Las páginas reubicadas mantienen sus URLs anteriores mediante `slug`; sus IDs internos siguen la nueva ubicación. Las referencias de paginación de AWS se actualizan con sus archivos, manteniendo las URLs y la secuencia del recorrido.

`_category_.json` se reserva para grupos sin un índice visible o para opciones de categoría que no se expresan en el documento, como mantener AWS inicialmente expandido. No hace falta duplicar ahí el título y la posición de un `index.mdx` visible.

- Compiladores e intérpretes y Tipos de aplicaciones se navegan desde Programación y lenguajes. Presentación web, React y Angular están en Frontend; Spring y NestJS, en Backend.
- Los lenguajes concretos comparten el índice de Lenguajes con sus conceptos generales. Las librerías se agrupan por función: Jackson en datos, Axios en Web APIs, RxJS y Lombok en programación.
- Las bases de datos están en Datos y persistencia; los protocolos, en Redes y comunicación; los contratos, REST, GraphQL, gRPC, SOAP y OpenAPI, en Programación y lenguajes → Tipos de aplicaciones → Web → Web APIs; las herramientas de pruebas, en Testing y calidad; Git, en Colaboración.
- Los proveedores cloud, incluido AWS, están en Despliegue → Cloud. Docker se agrupa en Runtime; Kubernetes, en Orquestación; Terraform y Ansible, en Infraestructura.
- Los índices antiguos que ya no forman parte de la navegación se conservan en `docs/theory/guia/compatibilidad`, con sus URLs anteriores y accesos o redirecciones. Se marcan como `unlisted` para evitar duplicarlos en el índice y la búsqueda.

## Estado de las secciones

El estado que se indica a continuación corresponde a los índices actuales de cada pilar:

- **Theory**: presenta las diez áreas anteriores. Diseño y arquitectura y la guía de AWS contienen material desarrollado; las páginas pendientes indican su estado mediante `<UnderConstruction>`.
- **POCs**: incluye las fichas de Microservices Spring y Hexagonal Nest.
- **Templates**: por ahora la sección contiene únicamente su índice; aún no hay páginas de templates individuales.
- **Libraries**: todavía no hay páginas de librerías; la sección queda pendiente hasta que existan las primeras.
- **Projects**: actualmente incluye la documentación de Paideia Code Site en `docs/projects/paideia-code-site`.

Los repositorios de código pueden conservarse y evolucionar de forma independiente; sus directorios locales no sustituyen la documentación canónica de este sitio.

## Componentes MDX globales

Los componentes se registran globalmente vía `src/theme/MDXComponents.tsx`, por lo que pueden usarse en cualquier `.mdx` sin imports. El inventario global actual es:

- `<ConceptCard>`: destaca conceptos. Props: `title` (string, requerido), `type` (`definicion` | `principio` | `patron` | `advertencia`, por defecto `definicion`) y children.
- `<Quiz>`: cuestionario interactivo. Recibe `question`, `options` y, opcionalmente, `explanation`.
- `<DrawioIframe>`: embebe un diagrama de draw.io. Recibe `src`, `title` y `height`.
- `<AwsMeta>` y `<AwsChecklist>`: componentes auxiliares para el contenido de AWS.
- `<UnderConstruction>`: aviso reutilizable para secciones planificadas cuyo contenido todavía está en construcción. Props opcionales: `title` y children.
- `<RepositoryLink>`: enlace destacado y responsive a un repositorio de GitHub. Recibe `href` y, opcionalmente, children para personalizar la etiqueta.

`src/components` también contiene `HomepageFeatures`, utilizado por la página de inicio; no es un componente global de MDX. La demo de componentes está en la ruta `/componentes-demo`.

## Rutas principales

- `/theory`
- `/pocs`
- `/pocs/hexagonal-nest`
- `/templates`
- `/libraries`
- `/projects`
- `/projects/paideia-code-site`
- `/componentes-demo`
