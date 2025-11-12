// Tipos y definiciones para el módulo de catálogos

export type CatalogType =
  | "Activos"
  | "Proveedores"
  | "Precios y Servicios"
  | "Códigos ATA"
  | "Ubicaciones"
  | "Centros de Costo"
  | "Responsables"
  | "Tipos de Servicio"
  | "Refacciones"

export type CatalogStatus = "Activo" | "Pendiente" | "Inactivo"

export interface Catalog {
  id: string
  name: string
  type: CatalogType
  description: string
  status: CatalogStatus
  responsible: string
  lastUpdate: string
  recordCount: number
}

export interface CatalogFilters {
  type: CatalogType | ""
  status: CatalogStatus | ""
  responsible: string
  dateFrom: string
  dateTo: string
}

// Tipos específicos para cada catálogo

export interface ATACode {
  id: string
  code: string
  category: string
  description: string
  system: string
}

export interface PriceService {
  id: string
  code: string
  service: string
  category: string
  price: number
  currency: string
  unit: string
}

export interface Provider {
  id: string
  rfc: string
  name: string
  services: string
  rating: number
  status: string
}

export interface Asset {
  id: string
  type: string
  model: string
  year: number
  location: string
  status: string
}

export interface Location {
  id: string
  code: string
  name: string
  address: string
  city: string
  state: string
  country: string
  type: string
}

export interface CostCenter {
  id: string
  code: string
  name: string
  department: string
  budget: number
  responsible: string
  status: string
}

export interface Responsible {
  id: string
  code: string
  name: string
  email: string
  phone: string
  department: string
  role: string
}

export interface ServiceType {
  id: string
  code: string
  name: string
  category: string
  description: string
  estimatedTime: string
  priority: string
}

export interface Part {
  id: string
  partNumber: string
  name: string
  category: string
  brand: string
  price: number
  stock: number
  unit: string
}

export type CatalogRecord =
  | ATACode
  | PriceService
  | Provider
  | Asset
  | Location
  | CostCenter
  | Responsible
  | ServiceType
  | Part

export interface Alert {
  id: string
  catalogId: string
  catalogType: CatalogType
  message: string
  severity: "Crítico" | "Urgente" | "Medio"
  timestamp: string
}

export interface CatalogStats {
  total: number
  active: number
  noRecentReport: number
  activeAlerts: number
}

// Tipos para formularios

export interface CatalogFormData {
  name: string
  type: CatalogType | ""
  description: string
}

export interface RecordFormData {
  [key: string]: string | number
}
