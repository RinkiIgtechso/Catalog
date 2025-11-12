# Módulo de Gestión de Catálogos - RENO FMS

## 📋 Descripción

Este es el módulo front-end completo para la gestión de catálogos del sistema RENO FMS. Incluye la interfaz completa para administrar 9 tipos diferentes de catálogos empresariales.

## 🎯 Características

### Funcionalidades Principales

- **Dashboard principal** con 4 tarjetas estadísticas
- **Filtros avanzados** (tipo, estado, responsable, fecha)
- **Lista de catálogos** con acciones (editar, dependencias, sincronizar)
- **Vista detallada** de registros por catálogo
- **CRUD completo** para catálogos y registros
- **Panel de alertas** en tiempo real
- **Exportación a Excel/CSV**
- **Sincronización individual y masiva**

### Tipos de Catálogos Soportados

1. **Activos** - Vehículos, maquinaria, herramientas, GPS y equipo especial
2. **Proveedores** - RFC, razón social, servicios autorizados y rating
3. **Precios y Servicios** - Tarifas por tipo de vehículo y proveedor
4. **Códigos ATA** - Sistema de códigos estándar para mantenimiento
5. **Ubicaciones** - Oficinas, almacenes y puntos de servicio
6. **Centros de Costo** - Departamentos y áreas de negocio
7. **Responsables** - Personal autorizado para aprobar servicios
8. **Tipos de Servicio** - Clasificación de servicios de mantenimiento
9. **Refacciones** - Partes y componentes autorizados

## 📁 Estructura del Proyecto

\`\`\`
/components
  ├── catalogs-dashboard.tsx      # Componente principal del dashboard
  ├── sidebar.tsx                 # Barra lateral de navegación
  ├── header.tsx                  # Encabezado con búsqueda y perfil
  ├── stat-cards.tsx              # Tarjetas estadísticas
  ├── catalog-filters.tsx         # Filtros de búsqueda
  ├── catalog-list.tsx            # Lista de catálogos
  ├── catalog-detail-view.tsx     # Vista detallada de registros
  ├── alerts-sidebar.tsx          # Panel de alertas
  ├── catalog-form-modal.tsx      # Modal para crear catálogo
  ├── catalog-edit-modal.tsx      # Modal para editar catálogo
  ├── catalog-record-form-modal.tsx    # Modal para crear registro
  ├── catalog-record-edit-modal.tsx    # Modal para editar registro
  └── catalog-dependencies-modal.tsx   # Modal de dependencias

/types
  └── catalog.types.ts            # Definiciones TypeScript

/lib
  ├── catalog-utils.ts            # Utilidades (exportar, formatear, validar)
  ├── mock-data.ts                # Datos de ejemplo
  └── i18n.ts                     # Sistema de traducciones

/hooks
  ├── use-catalog.ts              # Hook personalizado para gestión
  └── use-locale.ts               # Hook para gestión de idioma

/app
  ├── page.tsx                    # Página principal
  ├── layout.tsx                  # Layout con fuentes
  └── globals.css                 # Estilos globales con tema

\`\`\`

## 🚀 Integración al Sistema

### Paso 1: Copiar Archivos

Copie los siguientes directorios a su proyecto:
- `/components` (todos los archivos del módulo)
- `/types/catalog.types.ts`
- `/lib/catalog-utils.ts`
- `/lib/mock-data.ts`
- `/lib/i18n.ts`
- `/hooks/use-catalog.ts`
- `/hooks/use-locale.ts`

### Paso 2: Instalar Dependencias

El módulo utiliza las siguientes dependencias (ya incluidas en package.json):
- React 19
- Next.js 16
- Tailwind CSS v4
- shadcn/ui components
- Lucide React (iconos)

### Paso 3: Configurar Rutas

Agregar al sistema de navegación principal:

\`\`\`tsx
// En tu menú de navegación
<MenuItem 
  href="/admin/catalogos"
  icon={<Database />}
  label="Gestión de Catálogos"
/>
\`\`\`

### Paso 4: Integrar con Backend

Reemplazar los datos mock con llamadas a API:

\`\`\`tsx
// Ejemplo de integración con API
import { CatalogsDashboard } from '@/components/catalogs-dashboard';

export default async function CatalogsPage() {
  // Obtener datos del backend
  const catalogs = await fetch('/api/catalogs').then(r => r.json());
  const alerts = await fetch('/api/catalogs/alerts').then(r => r.json());
  const stats = await fetch('/api/catalogs/stats').then(r => r.json());

  return (
    <CatalogsDashboard 
      initialCatalogs={catalogs}
      initialAlerts={alerts}
      initialStats={stats}
    />
  );
}
\`\`\`

### Paso 5: Conectar Server Actions

Crear los siguientes endpoints en `/app/api/catalogs`:

\`\`\`typescript
// POST /api/catalogs - Crear catálogo
// PUT /api/catalogs/[id] - Actualizar catálogo
// DELETE /api/catalogs/[id] - Eliminar catálogo
// POST /api/catalogs/[id]/records - Crear registro
// PUT /api/catalogs/[id]/records/[recordId] - Actualizar registro
// DELETE /api/catalogs/[id]/records/[recordId] - Eliminar registro
// POST /api/catalogs/sync - Sincronizar catálogos
// GET /api/catalogs/[id]/dependencies - Obtener dependencias
\`\`\`

## 🎨 Personalización del Tema

El módulo utiliza un sistema de tokens de diseño en `globals.css`:

\`\`\`css
--background: 40 20% 97%;
--foreground: 0 10% 10%;
--primary: 0 73% 35%;      /* Rojo principal */
--primary-hover: 0 73% 45%; /* Rojo hover */
--sidebar-bg: 0 73% 30%;    /* Fondo sidebar */
/* ... más tokens */
\`\`\`

Para personalizar, modifique estos valores manteniendo la estructura.

## 📊 Estructura de Datos

### Catalog Interface
\`\`\`typescript
interface Catalog {
  id: string;
  name: string;
  type: CatalogType;
  description: string;
  status: 'Activo' | 'Pendiente' | 'Inactivo';
  responsible: string;
  lastUpdate: string;
  recordCount: number;
}
\`\`\`

Ver `types/catalog.types.ts` para todas las interfaces.

## 🔧 Funciones Principales

### Exportar a Excel
\`\`\`typescript
import { exportToCSV } from '@/lib/catalog-utils';

exportToCSV(data, 'catalogo-activos.csv');
\`\`\`

### Aplicar Filtros
\`\`\`typescript
import { useCatalog } from '@/hooks/use-catalog';

const { applyFilters, resetFilters } = useCatalog(catalogs);
applyFilters({ type: 'Activos', status: 'Activo' });
\`\`\`

### Validar Formularios
\`\`\`typescript
import { validateFormData, getFormFields } from '@/lib/catalog-utils';

const fields = getFormFields('Códigos ATA');
const error = validateFormData(formData, fields);
\`\`\`

## 🎯 Testing

Datos de prueba disponibles en `lib/mock-data.ts`:
- `mockCatalogs` - 9 catálogos de ejemplo
- `mockAlerts` - 4 alertas de ejemplo
- `mockATACodes` - Códigos ATA estándar
- `mockPriceServices` - Servicios con precios
- `mockProviders` - Proveedores de ejemplo
- `mockAssets` - Activos de ejemplo

## 🔐 Control de Acceso

Agregar validación de permisos en cada componente:

\`\`\`typescript
// Ejemplo de protección de rutas
import { auth } from '@/lib/auth';

export default async function CatalogsPage() {
  const session = await auth();
  
  if (!session?.user?.permissions?.includes('manage_catalogs')) {
    redirect('/unauthorized');
  }
  
  return <CatalogsDashboard />;
}
\`\`\`

## 📱 Responsive Design

El módulo es completamente responsive:
- **Desktop**: Vista completa con sidebar, lista y alertas
- **Tablet**: Sidebar colapsable, vista optimizada
- **Mobile**: Navegación hamburguesa, vistas apiladas

## 🌍 Internacionalización (i18n)

### Soporte de Idiomas

El módulo incluye soporte completo para **español e inglés** con cambio de idioma en tiempo real.

#### Características:
- ✅ Cambio de idioma en el header (icono de globo)
- ✅ Persistencia de preferencia en localStorage
- ✅ Todos los textos de la interfaz traducidos
- ✅ Formato de fechas según idioma seleccionado
- ✅ Más de 70 traducciones disponibles

### Archivos de Internacionalización

\`\`\`
/lib/i18n.ts              # Sistema de traducciones
/hooks/use-locale.ts      # Hook para gestión de idioma
\`\`\`

### Uso Básico

\`\`\`typescript
import { useLocale } from '@/hooks/use-locale';
import { t } from '@/lib/i18n';

function MiComponente() {
  const { locale, setLocale } = useLocale();
  
  return (
    <div>
      <h1>{t('header.welcome', locale)}</h1>
      <button onClick={() => setLocale(locale === 'es' ? 'en' : 'es')}>
        Cambiar idioma
      </button>
    </div>
  );
}
\`\`\`

### Agregar Nuevas Traducciones

Editar `/lib/i18n.ts`:

\`\`\`typescript
export const translations = {
  'tu.nueva.clave': { 
    es: 'Texto en español', 
    en: 'Text in English' 
  }
}
\`\`\`

### Cambiar Idioma por Defecto

Editar `/hooks/use-locale.ts`:

\`\`\`typescript
export const useLocale = create<LocaleStore>()(
  persist(
    (set) => ({
      locale: 'en', // Cambiar aquí ('es' o 'en')
      setLocale: (locale) => set({ locale }),
    }),
    { name: 'catalog-locale' }
  )
)
\`\`\`

### Traducciones Disponibles

**Categorías:**
- Header (encabezado, bienvenida)
- Stats (estadísticas)
- Filters (filtros)
- Catalog (lista de catálogos)
- Status (estados)
- Alerts (alertas)
- Detail View (vista detallada)
- Actions (acciones)
- Form Fields (campos de formulario)
- Messages (mensajes del sistema)

Ver archivo completo en `/lib/i18n.ts` para todas las claves disponibles.

### Agregar Soporte para Nuevos Idiomas

1. Actualizar el tipo `Locale` en `/lib/i18n.ts`:
\`\`\`typescript
type Locale = 'es' | 'en' | 'fr' // Agregar nuevo idioma
\`\`\`

2. Agregar traducciones para el nuevo idioma:
\`\`\`typescript
'header.welcome': { 
  es: 'Bienvenido', 
  en: 'Welcome',
  fr: 'Bienvenue' // Agregar traducción
}
\`\`\`

3. Actualizar el selector de idioma en el header

## 🐛 Debugging

Para depuración, busque console.log con prefijo `[v0]`:

\`\`\`typescript
console.log('[v0] Aplicando filtros:', filters);
console.log('[v0] Catálogo seleccionado:', catalogId);
\`\`\`

## 📞 Soporte

Para problemas de integración:
1. Verifique que todas las dependencias estén instaladas
2. Revise que los tipos TypeScript coincidan con su backend
3. Confirme que las rutas de importación sean correctas
4. Valide que el tema de Tailwind esté configurado

## 📝 Notas de Implementación

- Los componentes están diseñados para trabajar con Next.js 16 App Router
- Utiliza Server Components cuando es posible
- Los modales usan el componente Dialog de shadcn/ui
- Las tablas son completamente accesibles (ARIA)
- Los formularios tienen validación en tiempo real

## 🔄 Actualizaciones Futuras

Características planeadas:
- [ ] Búsqueda global en tiempo real
- [ ] Historial de cambios por catálogo
- [ ] Importación masiva desde Excel
- [ ] Notificaciones push de alertas
- [ ] Comparación de versiones de catálogos
- [ ] API REST documentada con OpenAPI
- [ ] Tests unitarios con Jest
- [ ] Tests E2E con Playwright

## 📄 Licencia

Este módulo es parte del sistema RENO FMS.

---

**Versión**: 1.0.0  
**Fecha**: Noviembre 2025  
**Desarrollado para**: RENO FMS (Fleet Management System)
