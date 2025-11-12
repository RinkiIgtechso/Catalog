// Servicio para interactuar con la API de catálogos
// Este archivo debe ser adaptado según su implementación de backend

import type { Catalog, CatalogRecord, Alert, CatalogStats, CatalogFilters } from "@/types/catalog.types"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api/catalogs"

/**
 * Cliente HTTP genérico
 */
async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  })

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "Error desconocido" }))
    throw new Error(error.message || `HTTP ${response.status}`)
  }

  return response.json()
}

/**
 * Servicios de Catálogos
 */
export const catalogService = {
  // Obtener todos los catálogos
  async getCatalogs(filters?: CatalogFilters): Promise<Catalog[]> {
    const params = new URLSearchParams()
    if (filters?.type) params.append("type", filters.type)
    if (filters?.status) params.append("status", filters.status)
    if (filters?.responsible) params.append("responsible", filters.responsible)
    if (filters?.dateFrom) params.append("dateFrom", filters.dateFrom)
    if (filters?.dateTo) params.append("dateTo", filters.dateTo)

    const query = params.toString()
    return fetchAPI<Catalog[]>(query ? `?${query}` : "")
  },

  // Obtener catálogo por ID
  async getCatalog(id: string): Promise<Catalog> {
    return fetchAPI<Catalog>(`/${id}`)
  },

  // Crear catálogo
  async createCatalog(data: { name: string; type: string; description: string }): Promise<Catalog> {
    return fetchAPI<Catalog>("", {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  // Actualizar catálogo
  async updateCatalog(id: string, data: Partial<Catalog>): Promise<Catalog> {
    return fetchAPI<Catalog>(`/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  },

  // Eliminar catálogo
  async deleteCatalog(id: string): Promise<{ success: boolean }> {
    return fetchAPI<{ success: boolean }>(`/${id}`, {
      method: "DELETE",
    })
  },

  // Obtener registros de un catálogo
  async getCatalogRecords(catalogId: string): Promise<CatalogRecord[]> {
    return fetchAPI<CatalogRecord[]>(`/${catalogId}/records`)
  },

  // Crear registro en catálogo
  async createRecord(catalogId: string, data: any): Promise<CatalogRecord> {
    return fetchAPI<CatalogRecord>(`/${catalogId}/records`, {
      method: "POST",
      body: JSON.stringify(data),
    })
  },

  // Actualizar registro
  async updateRecord(catalogId: string, recordId: string, data: any): Promise<CatalogRecord> {
    return fetchAPI<CatalogRecord>(`/${catalogId}/records/${recordId}`, {
      method: "PUT",
      body: JSON.stringify(data),
    })
  },

  // Eliminar registro
  async deleteRecord(catalogId: string, recordId: string): Promise<{ success: boolean }> {
    return fetchAPI<{ success: boolean }>(`/${catalogId}/records/${recordId}`, {
      method: "DELETE",
    })
  },

  // Obtener estadísticas
  async getStats(): Promise<CatalogStats> {
    return fetchAPI<CatalogStats>("/stats")
  },

  // Obtener alertas
  async getAlerts(): Promise<Alert[]> {
    return fetchAPI<Alert[]>("/alerts")
  },

  // Sincronizar catálogo
  async syncCatalog(id: string): Promise<{ success: boolean; lastSync: string }> {
    return fetchAPI<{ success: boolean; lastSync: string }>(`/${id}/sync`, {
      method: "POST",
    })
  },

  // Sincronizar todos los catálogos
  async syncAll(): Promise<{ success: boolean; catalogsSynced: number }> {
    return fetchAPI<{ success: boolean; catalogsSynced: number }>("/sync-all", {
      method: "POST",
    })
  },

  // Obtener dependencias
  async getDependencies(id: string): Promise<Array<{ catalogId: string; catalogName: string; relationship: string }>> {
    return fetchAPI<Array<{ catalogId: string; catalogName: string; relationship: string }>>(`/${id}/dependencies`)
  },

  // Exportar catálogo
  async exportCatalog(id: string, format: "csv" | "xlsx" = "csv"): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/${id}/export?format=${format}`)
    if (!response.ok) throw new Error("Error al exportar")
    return response.blob()
  },
}
