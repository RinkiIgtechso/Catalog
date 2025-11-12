// Datos de ejemplo para desarrollo y testing

import type { Catalog, Alert, ATACode, PriceService, Provider, Asset } from "@/types/catalog.types"

export const mockCatalogs: Catalog[] = [
  {
    id: "CAT001",
    name: "Catálogo de Activos",
    type: "Activos",
    description: "Vehículos, maquinaria, herramientas, GPS y equipo especial",
    status: "Activo",
    responsible: "Juan Pérez",
    lastUpdate: "2025-11-10T09:30:00",
    recordCount: 65,
  },
  {
    id: "CAT002",
    name: "Catálogo de Proveedores",
    type: "Proveedores",
    description: "RFC, razón social, servicios autorizados y rating",
    status: "Activo",
    responsible: "María González",
    lastUpdate: "2025-11-09T15:45:00",
    recordCount: 23,
  },
  {
    id: "CAT003",
    name: "Catálogo de Precios y Servicios",
    type: "Precios y Servicios",
    description: "Tarifas por tipo de vehículo y proveedor",
    status: "Pendiente",
    responsible: "Carlos Ramírez",
    lastUpdate: "2025-11-10T08:15:00",
    recordCount: 142,
  },
  {
    id: "CAT004",
    name: "Catálogo de Códigos ATA",
    type: "Códigos ATA",
    description: "Sistema de códigos estándar para mantenimiento",
    status: "Activo",
    responsible: "Ana Martínez",
    lastUpdate: "2025-11-08T14:20:00",
    recordCount: 40,
  },
  {
    id: "CAT005",
    name: "Catálogo de Ubicaciones",
    type: "Ubicaciones",
    description: "Oficinas, almacenes y puntos de servicio",
    status: "Activo",
    responsible: "Luis Torres",
    lastUpdate: "2025-11-07T11:00:00",
    recordCount: 18,
  },
  {
    id: "CAT006",
    name: "Catálogo de Centros de Costo",
    type: "Centros de Costo",
    description: "Departamentos y áreas de negocio",
    status: "Activo",
    responsible: "Patricia Silva",
    lastUpdate: "2025-11-09T10:30:00",
    recordCount: 12,
  },
  {
    id: "CAT007",
    name: "Catálogo de Responsables",
    type: "Responsables",
    description: "Personal autorizado para aprobar servicios",
    status: "Activo",
    responsible: "Roberto Díaz",
    lastUpdate: "2025-11-10T07:45:00",
    recordCount: 28,
  },
  {
    id: "CAT008",
    name: "Catálogo de Tipos de Servicio",
    type: "Tipos de Servicio",
    description: "Clasificación de servicios de mantenimiento",
    status: "Activo",
    responsible: "Elena Morales",
    lastUpdate: "2025-11-06T16:20:00",
    recordCount: 35,
  },
  {
    id: "CAT009",
    name: "Catálogo de Refacciones",
    type: "Refacciones",
    description: "Partes y componentes autorizados",
    status: "Pendiente",
    responsible: "Miguel Ángel Ruiz",
    lastUpdate: "2025-11-05T13:15:00",
    recordCount: 156,
  },
]

export const mockAlerts: Alert[] = [
  {
    id: "ALR001",
    catalogId: "CAT001",
    catalogType: "Activos",
    message: "Faltan 5 vehículos sin sincronizar con módulo de flotas",
    severity: "Crítico",
    timestamp: "2h",
  },
  {
    id: "ALR002",
    catalogId: "CAT002",
    catalogType: "Centros de Costo",
    message: "Falta asignar responsable",
    severity: "Urgente",
    timestamp: "4h",
  },
  {
    id: "ALR003",
    catalogId: "CAT003",
    catalogType: "Proveedores",
    message: "Datos de contacto incompletos (3 registros)",
    severity: "Medio",
    timestamp: "1d",
  },
  {
    id: "ALR004",
    catalogId: "CAT004",
    catalogType: "Precios y Servicios",
    message: "Tarifas desactualizadas detectadas",
    severity: "Medio",
    timestamp: "2d",
  },
]

export const mockATACodes: ATACode[] = [
  { id: "1", code: "ATA-00", category: "General", description: "Información general del vehículo", system: "General" },
  { id: "2", code: "ATA-10", category: "Motor", description: "Sistema de motor y componentes", system: "Propulsión" },
  { id: "3", code: "ATA-20", category: "Transmisión", description: "Sistema de transmisión", system: "Propulsión" },
  // ... más códigos ATA
]

export const mockPriceServices: PriceService[] = [
  {
    id: "1",
    code: "SRV-001",
    service: "Cambio de aceite y filtros",
    category: "Mantenimiento Preventivo",
    price: 850,
    currency: "MXN",
    unit: "Servicio",
  },
  {
    id: "2",
    code: "SRV-002",
    service: "Alineación y balanceo",
    category: "Mantenimiento Preventivo",
    price: 450,
    currency: "MXN",
    unit: "Servicio",
  },
  // ... más servicios
]

export const mockProviders: Provider[] = [
  {
    id: "1",
    rfc: "TAM850101ABC",
    name: "Talleres Automotrices México",
    services: "Mantenimiento preventivo y correctivo",
    rating: 4.8,
    status: "Activo",
  },
  {
    id: "2",
    rfc: "SER920315XYZ",
    name: "Servicios Especializados Rojas",
    services: "Reparación de transmisiones",
    rating: 4.5,
    status: "Activo",
  },
  // ... más proveedores
]

export const mockAssets: Asset[] = [
  { id: "VH001", type: "Vehículo", model: "Ford F-150", year: 2023, location: "CDMX", status: "Activo" },
  {
    id: "VH002",
    type: "Vehículo",
    model: "Chevrolet Silverado",
    year: 2022,
    location: "Guadalajara",
    status: "Activo",
  },
  { id: "GPS015", type: "GPS", model: "Garmin Fleet 790", year: 2024, location: "CDMX", status: "Activo" },
]
