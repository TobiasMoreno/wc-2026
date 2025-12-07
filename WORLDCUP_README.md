# Mundial 2026 - Visualización Interactiva

Esta aplicación Angular proporciona una visualización completa e interactiva del Mundial de Fútbol 2026, con todas las fases del torneo, filtros avanzados y búsqueda global.

## 📋 Características

### Funcionalidades Principales

1. **Fase de Grupos**
   - 12 grupos (A-L) organizados en accordions de PrimeNG
   - Visualización de todos los partidos por grupo
   - Información detallada de cada partido (equipos, fecha, estadio, ciudad)

2. **Fase Eliminatoria**
   - Round of 32
   - Round of 16
   - Cuartos de Final
   - Semifinales
   - Tercer Puesto
   - Final
   - Dos modos de visualización: Accordion y Bracket (estilo torneo)

3. **Sistema de Filtros**
   - Filtro por equipo
   - Filtro por estadio
   - Filtro por ciudad
   - Filtro por fase del torneo

4. **Búsqueda Global**
   - Buscar equipos, estadios, ciudades y partidos
   - Búsqueda en tiempo real

5. **Gestión de Resultados**
   - Actualizar resultados de partidos
   - Soporte para penales en fases eliminatorias
   - Vista detallada de cada partido

## 🏗️ Estructura del Proyecto

```
src/app/
├── components/
│   ├── header/              # Header con búsqueda global
│   ├── filters-panel/       # Panel lateral de filtros
│   ├── group-card/          # Tarjeta de partido en grupos
│   ├── group-list/          # Lista de grupos con accordion
│   ├── knockout-bracket/    # Visor de llaves eliminatorias
│   ├── match-card/          # Tarjeta genérica de partido
│   ├── match-dialog/        # Modal de detalles del partido
│   └── worldcup-page/       # Página principal contenedora
├── data/
│   └── worldcup-data.ts     # Datos del Mundial 2026
├── models/
│   ├── match.model.ts       # Modelo de partido
│   ├── team.model.ts        # Modelo de equipo
│   ├── stadium.model.ts     # Modelo de estadio
│   ├── phase.model.ts       # Modelo de fases
│   └── index.ts             # Exports centralizados
└── services/
    └── worldcup.service.ts  # Servicio centralizado
```

## 🔧 Tecnologías Utilizadas

- **Angular 19** - Framework principal con standalone components
- **TypeScript 5.7** - Lenguaje de programación
- **Tailwind CSS 4** - Framework de estilos utility-first
- **PrimeNG 19** - Biblioteca de componentes UI
  - Accordion (fase de grupos)
  - Card (tarjetas de partidos)
  - Button (botones)
  - Dialog (modales)
  - Sidebar (panel de filtros)
  - Dropdown (filtros)
  - TabView (navegación entre fases)
  - InputText (búsqueda)
  - InputNumber (resultados)
- **PrimeIcons** - Iconos

## 📦 Instalación y Ejecución

### Prerrequisitos

- Node.js (v18 o superior)
- npm o yarn

### Pasos

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en desarrollo:
```bash
npm start
```

3. Compilar para producción:
```bash
npm run build
```

La aplicación estará disponible en `http://localhost:4200`

## 📝 Actualización de Datos

### Cómo Actualizar los Datos del Mundial

Los datos del torneo se encuentran en `src/app/data/worldcup-data.ts`. Para actualizar los datos:

#### 1. Actualizar Equipos

Edita el array `TEAMS`:

```typescript
export const TEAMS: Team[] = [
  { id: 'arg', name: 'Argentina', code: 'ARG', group: 'A' },
  // Agregar más equipos...
];
```

#### 2. Actualizar Estadios

Edita el array `STADIUMS`:

```typescript
export const STADIUMS: Stadium[] = [
  { 
    id: 'metlife', 
    name: 'MetLife Stadium', 
    city: 'East Rutherford', 
    country: 'Estados Unidos', 
    capacity: 82500 
  },
  // Agregar más estadios...
];
```

#### 3. Agregar Partidos de Grupo

Usa la función helper `createGroupMatch`:

```typescript
createGroupMatch(
  'ga1',           // ID único del partido
  'A',             // Grupo
  1,               // Número de partido
  'arg',           // ID del equipo local
  'per',           // ID del equipo visitante
  'metlife',       // ID del estadio
  createDate(2026, 6, 11, 20)  // Fecha (año, mes, día, hora UTC)
)
```

#### 4. Agregar Partidos Eliminatorios

Usa la función helper `createKnockoutMatch`:

```typescript
createKnockoutMatch(
  'ko1',                              // ID único
  'round-of-32',                      // Fase
  'Round of 32',                      // Nombre de la ronda
  1,                                  // Número de partido
  'arg',                              // ID equipo local (o null)
  'col',                              // ID equipo visitante (o null)
  'metlife',                          // ID del estadio
  createDate(2026, 7, 2, 17)         // Fecha
)
```

#### 5. Actualizar Resultados

Los resultados se pueden actualizar de dos formas:

**Opción 1: Desde la UI**
- Haz clic en "Ver detalles" en cualquier partido
- Ingresa los resultados y guarda

**Opción 2: Programáticamente**
```typescript
worldCupService.updateMatchResult('ga1', {
  homeScore: 2,
  awayScore: 1,
  homePenalties: undefined,  // Solo para fases eliminatorias
  awayPenalties: undefined
});
```

## 🎨 Personalización

### Modificar Estilos

Los estilos se manejan principalmente con Tailwind CSS. Puedes:

1. **Modificar colores**: Edita `tailwind.config.js`
2. **Agregar estilos personalizados**: En los archivos `.css` de cada componente
3. **Cambiar tema de PrimeNG**: Modifica `app.config.ts`

### Agregar Nuevas Funcionalidades

1. **Nuevo Componente**: Usa el CLI de Angular:
```bash
ng generate component components/nuevo-componente
```

2. **Nuevo Servicio**: 
```bash
ng generate service services/nuevo-servicio
```

## 📱 Diseño Responsive

La aplicación está completamente responsive:

- **Mobile**: Layout vertical optimizado
- **Tablet**: Layout híbrido
- **Desktop**: Layout completo con todas las funcionalidades

Las clases de Tailwind (`md:`, `lg:`, etc.) se usan extensivamente para adaptar el diseño.

## 🔍 Componentes Principales

### WorldCupService

Servicio centralizado que maneja:
- Obtención de partidos (todos, por fase, por grupo, etc.)
- Búsqueda global
- Actualización de resultados
- Conversión de horarios a tiempo local

### MatchCardComponent

Componente reusable para mostrar partidos con:
- Información de equipos
- Resultado (si está disponible)
- Fecha y estadio
- Botón para ver detalles

### GroupListComponent

Muestra la fase de grupos usando:
- Accordion de PrimeNG
- Organización por grupos A-L
- Filtrado y búsqueda integrados

### KnockoutBracketComponent

Visualiza las fases eliminatorias con:
- Modo accordion (lista colapsable)
- Modo bracket (estilo torneo horizontal)
- Navegación por fases

### FiltersPanelComponent

Panel lateral con filtros:
- Dropdowns para cada tipo de filtro
- Actualización reactiva
- Botón para limpiar filtros

## 🚀 Despliegue

### Netlify

1. Compilar el proyecto:
```bash
npm run build
```

2. El directorio `dist/wc-2026` contiene los archivos listos para desplegar

3. Configurar en Netlify:
   - Build command: `npm run build`
   - Publish directory: `dist/wc-2026`

### Otras Plataformas

El proyecto se puede desplegar en cualquier plataforma que soporte aplicaciones Angular estáticas:
- Vercel
- Firebase Hosting
- AWS S3 + CloudFront
- GitHub Pages

## 📚 Recursos

- [Documentación Angular](https://angular.io/docs)
- [Documentación Tailwind CSS](https://tailwindcss.com/docs)
- [Documentación PrimeNG](https://primeng.org/)
- [FIFA World Cup 2026](https://www.fifa.com/fifaplus/en/tournaments/mens/worldcup/canadamexicousa2026)

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## ⚠️ Notas Importantes

- Los datos del Mundial 2026 son de ejemplo. Actualiza con datos oficiales de FIFA cuando estén disponibles.
- Las fechas están en UTC. El servicio convierte automáticamente a la zona horaria local del usuario.
- Los resultados se almacenan en memoria. Para persistencia, considera agregar un backend o usar localStorage.

---

Desarrollado con ❤️ para el Mundial 2026

