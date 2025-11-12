// Utilidades para el módulo de catálogos

import type { CatalogType } from "@/types/catalog.types"

/**
 * Exporta datos a formato CSV
 */
export function exportToCSV(data: any[], filename: string) {
  if (data.length === 0) return

  const headers = Object.keys(data[0])
  const csvContent = [
    headers.join(","),
    ...data.map((row) =>
      headers
        .map((header) => {
          const value = row[header]
          // Escapar valores que contienen comas o comillas
          if (typeof value === "string" && (value.includes(",") || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`
          }
          return value
        })
        .join(","),
    ),
  ].join("\n")

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
  const link = document.createElement("a")
  const url = URL.createObjectURL(blob)

  link.setAttribute("href", url)
  link.setAttribute("download", filename)
  link.style.visibility = "hidden"
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Formatea fecha en formato legible
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString("es-MX", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}

/**
 * Obtiene el color del badge según el estado
 */
export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    Activo: "bg-green-100 text-green-800",
    Pendiente: "bg-yellow-100 text-yellow-800",
    Inactivo: "bg-gray-100 text-gray-800",
  }
  return colors[status] || colors["Inactivo"]
}

/**
 * Obtiene el color de la alerta según la severidad
 */
export function getAlertColor(severity: string): string {
  const colors: Record<string, string> = {
    Crítico: "bg-red-500",
    Urgente: "bg-pink-500",
    Medio: "bg-gray-500",
  }
  return colors[severity] || colors["Medio"]
}

/**
 * Obtiene los campos del formulario según el tipo de catálogo
 */
export function getFormFields(catalogType: CatalogType): Array<{
  name: string
  label: string
  type: "text" | "number" | "select"
  options?: string[]
  required?: boolean
}> {
  const fieldsByType: Record<string, any> = {
    "Códigos ATA": [
      { name: "code", label: "Código", type: "text", required: true },
      { name: "category", label: "Categoría", type: "text", required: true },
      { name: "description", label: "Descripción", type: "text", required: true },
      { name: "system", label: "Sistema", type: "text", required: true },
    ],
    "Precios y Servicios": [
      { name: "code", label: "Código", type: "text", required: true },
      { name: "service", label: "Servicio", type: "text", required: true },
      {
        name: "category",
        label: "Categoría",
        type: "select",
        options: ["Mantenimiento Preventivo", "Reparación", "Estética", "Diagnóstico"],
        required: true,
      },
      { name: "price", label: "Precio", type: "number", required: true },
      { name: "currency", label: "Moneda", type: "select", options: ["MXN", "USD"], required: true },
      { name: "unit", label: "Unidad", type: "text", required: true },
    ],
    Proveedores: [
      { name: "rfc", label: "RFC", type: "text", required: true },
      { name: "name", label: "Nombre", type: "text", required: true },
      { name: "services", label: "Servicios", type: "text", required: true },
      { name: "rating", label: "Calificación", type: "number", required: true },
      { name: "status", label: "Estado", type: "select", options: ["Activo", "Inactivo"], required: true },
    ],
    Activos: [
      { name: "id", label: "ID", type: "text", required: true },
      {
        name: "type",
        label: "Tipo",
        type: "select",
        options: ["Vehículo", "GPS", "Herramienta", "Maquinaria"],
        required: true,
      },
      { name: "model", label: "Modelo", type: "text", required: true },
      { name: "year", label: "Año", type: "number", required: true },
      { name: "location", label: "Ubicación", type: "text", required: true },
      {
        name: "status",
        label: "Estado",
        type: "select",
        options: ["Activo", "Mantenimiento", "Inactivo"],
        required: true,
      },
    ],
    Ubicaciones: [
      { name: "code", label: "Código", type: "text", required: true },
      { name: "name", label: "Nombre", type: "text", required: true },
      { name: "address", label: "Dirección", type: "text", required: true },
      { name: "city", label: "Ciudad", type: "text", required: true },
      { name: "state", label: "Estado", type: "text", required: true },
      { name: "country", label: "País", type: "text", required: true },
      {
        name: "type",
        label: "Tipo",
        type: "select",
        options: ["Oficina", "Almacén", "Taller", "Sucursal"],
        required: true,
      },
    ],
    "Centros de Costo": [
      { name: "code", label: "Código", type: "text", required: true },
      { name: "name", label: "Nombre", type: "text", required: true },
      { name: "department", label: "Departamento", type: "text", required: true },
      { name: "budget", label: "Presupuesto", type: "number", required: true },
      { name: "responsible", label: "Responsable", type: "text", required: true },
      { name: "status", label: "Estado", type: "select", options: ["Activo", "Inactivo"], required: true },
    ],
    Responsables: [
      { name: "code", label: "Código", type: "text", required: true },
      { name: "name", label: "Nombre", type: "text", required: true },
      { name: "email", label: "Email", type: "text", required: true },
      { name: "phone", label: "Teléfono", type: "text", required: true },
      { name: "department", label: "Departamento", type: "text", required: true },
      { name: "role", label: "Rol", type: "text", required: true },
    ],
    "Tipos de Servicio": [
      { name: "code", label: "Código", type: "text", required: true },
      { name: "name", label: "Nombre", type: "text", required: true },
      { name: "category", label: "Categoría", type: "text", required: true },
      { name: "description", label: "Descripción", type: "text", required: true },
      { name: "estimatedTime", label: "Tiempo Estimado", type: "text", required: true },
      { name: "priority", label: "Prioridad", type: "select", options: ["Alta", "Media", "Baja"], required: true },
    ],
    Refacciones: [
      { name: "partNumber", label: "Número de Parte", type: "text", required: true },
      { name: "name", label: "Nombre", type: "text", required: true },
      { name: "category", label: "Categoría", type: "text", required: true },
      { name: "brand", label: "Marca", type: "text", required: true },
      { name: "price", label: "Precio", type: "number", required: true },
      { name: "stock", label: "Existencias", type: "number", required: true },
      { name: "unit", label: "Unidad", type: "text", required: true },
    ],
  }

  return fieldsByType[catalogType] || []
}

/**
 * Valida los datos del formulario
 */
export function validateFormData(data: Record<string, any>, fields: ReturnType<typeof getFormFields>): string | null {
  for (const field of fields) {
    if (field.required && !data[field.name]) {
      return `El campo ${field.label} es requerido`
    }

    if (field.type === "number" && data[field.name] && isNaN(Number(data[field.name]))) {
      return `El campo ${field.label} debe ser un número válido`
    }
  }

  return null
}
