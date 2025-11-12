type Locale = "es" | "en"

interface Translations {
  [key: string]: {
    es: string
    en: string
  }
}

export const translations: Translations = {
  // Header
  "header.welcome": { es: "Bienvenido, Turbofin Admin", en: "Welcome, Turbofin Admin" },
  "header.subtitle": { es: "Configuración de Catálogos Maestros", en: "Master Catalog Configuration" },
  "header.catalogModule": { es: "Módulo de catálogos", en: "Catalog Module" },

  // Stat Cards
  "stats.configured": { es: "Catálogos Configurados", en: "Configured Catalogs" },
  "stats.pending": { es: "Pendientes de Validar", en: "Pending Validation" },
  "stats.lastSync": { es: "Última Sincronización", en: "Last Synchronization" },
  "stats.alerts": { es: "Alertas Activas", en: "Active Alerts" },
  "stats.today": { es: "Hoy", en: "Today" },

  // Filters
  "filters.title": { es: "Filtros de Catálogos", en: "Catalog Filters" },
  "filters.type": { es: "Tipo de Catálogo", en: "Catalog Type" },
  "filters.status": { es: "Estado", en: "Status" },
  "filters.responsible": { es: "Responsable", en: "Responsible" },
  "filters.date": { es: "Fecha de Actualización", en: "Update Date" },
  "filters.apply": { es: "Aplicar Filtros", en: "Apply Filters" },
  "filters.reset": { es: "Reiniciar", en: "Reset" },
  "filters.select": { es: "Seleccionar", en: "Select" },
  "filters.allTypes": { es: "Todos los tipos", en: "All types" },
  "filters.allStatuses": { es: "Todos los estados", en: "All statuses" },
  "filters.allResponsibles": { es: "Todos los responsables", en: "All responsibles" },

  // Catalog List
  "catalog.list": { es: "Lista de Catálogos", en: "Catalog List" },
  "catalog.add": { es: "Agregar Catálogo", en: "Add Catalog" },
  "catalog.export": { es: "Exportar a Excel", en: "Export to Excel" },
  "catalog.syncAll": { es: "Validar y Sincronizar Todos", en: "Validate and Sync All" },
  "catalog.edit": { es: "Editar", en: "Edit" },
  "catalog.dependencies": { es: "Dependencias", en: "Dependencies" },
  "catalog.sync": { es: "Sincronizar", en: "Synchronize" },
  "catalog.lastUpdate": { es: "Última actualización", en: "Last update" },
  "catalog.records": { es: "registros", en: "records" },

  // Catalog Types
  "catalogType.activos": { es: "Catálogo de Activos", en: "Assets Catalog" },
  "catalogType.proveedores": { es: "Catálogo de Proveedores", en: "Providers Catalog" },
  "catalogType.precios": { es: "Catálogo de Precios y Servicios", en: "Prices & Services Catalog" },
  "catalogType.ata": { es: "Catálogo de Códigos ATA", en: "ATA Codes Catalog" },
  "catalogType.ubicaciones": { es: "Catálogo de Ubicaciones", en: "Locations Catalog" },
  "catalogType.centros": { es: "Catálogo de Centros de Costo", en: "Cost Centers Catalog" },
  "catalogType.responsables": { es: "Catálogo de Responsables", en: "Responsibles Catalog" },
  "catalogType.servicios": { es: "Catálogo de Tipos de Servicio", en: "Service Types Catalog" },
  "catalogType.refacciones": { es: "Catálogo de Refacciones", en: "Parts Catalog" },

  // Status
  "status.active": { es: "Activo", en: "Active" },
  "status.pending": { es: "Pendiente", en: "Pending" },
  "status.inactive": { es: "Inactivo", en: "Inactive" },

  // Alerts
  "alerts.title": { es: "Alertas Activas", en: "Active Alerts" },
  "alerts.critical": { es: "Crítico", en: "Critical" },
  "alerts.urgent": { es: "Urgente", en: "Urgent" },
  "alerts.medium": { es: "Medio", en: "Medium" },
  "alerts.outOfZone": { es: "Out of zone", en: "Out of zone" },
  "alerts.offline": { es: "Offline", en: "Offline" },
  "alerts.notReported": { es: "Not reported", en: "Not reported" },
  "alerts.incomplete": { es: "Datos de contacto incompletos", en: "Incomplete contact data" },
  "alerts.outdated": { es: "Tarifas desactualizadas detectadas", en: "Outdated rates detected" },
  "alerts.total": { es: "Mostrando", en: "Showing" },
  "alerts.of": { es: "de", en: "of" },

  // Detail View
  "detail.addRecord": { es: "Agregar Registro", en: "Add Record" },
  "detail.exportExcel": { es: "Exportar", en: "Export" },
  "detail.totalRecords": { es: "Total de registros", en: "Total records" },
  "detail.showing": { es: "Mostrando", en: "Showing" },
  "detail.of": { es: "de", en: "of" },
  "detail.close": { es: "Cerrar", en: "Close" },

  // Actions
  "action.save": { es: "Guardar", en: "Save" },
  "action.cancel": { es: "Cancelar", en: "Cancel" },
  "action.delete": { es: "Eliminar", en: "Delete" },
  "action.confirm": { es: "Confirmar", en: "Confirm" },

  // Form Fields
  "form.name": { es: "Nombre", en: "Name" },
  "form.type": { es: "Tipo", en: "Type" },
  "form.description": { es: "Descripción", en: "Description" },
  "form.status": { es: "Estado", en: "Status" },
  "form.code": { es: "Código", en: "Code" },
  "form.category": { es: "Categoría", en: "Category" },
  "form.service": { es: "Servicio", en: "Service" },
  "form.price": { es: "Precio", en: "Price" },
  "form.currency": { es: "Moneda", en: "Currency" },
  "form.unit": { es: "Unidad", en: "Unit" },
  "form.model": { es: "Modelo", en: "Model" },
  "form.year": { es: "Año", en: "Year" },
  "form.location": { es: "Ubicación", en: "Location" },

  // Messages
  "message.syncing": { es: "Sincronizando...", en: "Synchronizing..." },
  "message.syncSuccess": { es: "Sincronización completada", en: "Synchronization completed" },
  "message.deleteConfirm": {
    es: "¿Estás seguro de eliminar este registro?",
    en: "Are you sure you want to delete this record?",
  },
  "message.saved": { es: "Guardado exitosamente", en: "Saved successfully" },
}

export function t(key: string, locale: Locale = "es"): string {
  return translations[key]?.[locale] || key
}
