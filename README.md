# CMX Memories Web UI

> Interfaz web para el sistema de memorias cmx-memories

## Descripción

Aplicación web moderna para visualizar, buscar y gestionar memorias del sistema cmx-memories. Construida con Next.js 14, React Query y Tailwind CSS.

## Características

- 📊 **Dashboard** - Resumen con estadísticas y distribución por tipo
- 🔍 **Búsqueda en tiempo real** - Con debounce de 300ms
- 🏷️ **Filtros por tipo** - memory, idea, task, note, decision, bugfix, etc.
- 📝 **CRUD completo** - Crear, leer, editar y eliminar memorias
- 📱 **Responsive** - Desktop y móvil
- 🌙 **Dark mode** - Soporte automático según preferencia del sistema
- ✍️ **Markdown** - Renderizado de contenido con react-markdown

## Stack Tecnológico

- **Framework**: Next.js 14 (App Router)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS
- **Estado**: React Query (@tanstack/react-query)
- **Iconos**: Lucide React
- **Markdown**: react-markdown
- **Utilidades**: clsx, tailwind-merge

## Requisitos

- Node.js 20+
- cmx-memories API corriendo (puerto 3000)

## Instalación

```bash
cd cmx-memories-web
npm install
```

## Configuración

Crear archivo `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
NEXT_PUBLIC_API_KEY=cmx-dev-key
```

## Desarrollo

```bash
npm run dev
```

Abre http://localhost:3001

## Producción

```bash
npm run build
npm start
```

## Estructura del Proyecto

```
src/
├── app/                    # Next.js App Router
│   ├── page.tsx            # Dashboard
│   ├── memories/
│   │   ├── page.tsx        # Lista de memorias
│   │   ├── new/page.tsx    # Crear memoria
│   │   └── [id]/
│   │       ├── page.tsx    # Detalle
│   │       └── edit/page.tsx # Editar
├── components/
│   ├── ui/                 # Componentes base
│   ├── layout/             # Header, Sidebar
│   ├── memories/           # MemoryCard, MemoryList
│   ├── search/             # SearchBar
│   └── filters/            # TypeFilter
├── hooks/                  # React Query hooks
├── lib/                    # API client, utils
├── types/                  # TypeScript interfaces
└── providers/              # React Query provider
```

## API Endpoints Utilizados

| Método | Endpoint | Uso |
|--------|----------|-----|
| GET | `/api/memories` | Listar memorias |
| GET | `/api/memories/:id` | Obtener memoria |
| POST | `/api/memories` | Crear memoria |
| PUT | `/api/memories/:id` | Actualizar memoria |
| DELETE | `/api/memories/:id` | Eliminar memoria |
| GET | `/api/memories/search?q=query` | Buscar memorias |
| GET | `/api/types` | Listar tipos |

## Licencia

MIT - Daniel L10N
