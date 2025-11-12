"use client"

import { useState } from "react"
import { X, Plus, Edit, Trash2, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CatalogRecordFormModal } from "./catalog-record-form-modal"
import { CatalogRecordEditModal } from "./catalog-record-edit-modal"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

interface CatalogDetailViewProps {
  catalog: {
    name: string
    description: string
    items: number
  }
  onClose: () => void
}

export function CatalogDetailView({ catalog, onClose }: CatalogDetailViewProps) {
  const { locale } = useLocale()
  const [showAddRecordModal, setShowAddRecordModal] = useState(false)
  const [showEditRecordModal, setShowEditRecordModal] = useState(false)
  const [selectedRecord, setSelectedRecord] = useState<any>(null)
  const [selectedRecordIndex, setSelectedRecordIndex] = useState<number>(-1)
  const [localTableData, setLocalTableData] = useState<any[]>([])

  // Datos de ejemplo para códigos ATA
  const ataCodesData = [
    {
      code: "ATA 01",
      category: locale === "es" ? "Pesadas" : "Heavy",
      description: locale === "es" ? "Mantenimiento de peso y balance" : "Weight and balance maintenance",
    },
    {
      code: "ATA 02",
      category: locale === "es" ? "Limites" : "Limits",
      description: locale === "es" ? "Límites operacionales" : "Operational limits",
    },
    {
      code: "ATA 05",
      category: locale === "es" ? "Inspecciones" : "Inspections",
      description: locale === "es" ? "Inspecciones periódicas y chequeos" : "Periodic inspections and checks",
    },
    {
      code: "ATA 06",
      category: locale === "es" ? "Dimensiones" : "Dimensions",
      description: locale === "es" ? "Dimensiones y áreas" : "Dimensions and areas",
    },
    {
      code: "ATA 07",
      category: locale === "es" ? "Levante" : "Lifting",
      description: locale === "es" ? "Levantamiento y apoyo" : "Lifting and support",
    },
    {
      code: "ATA 08",
      category: locale === "es" ? "Nivelación" : "Leveling",
      description: locale === "es" ? "Nivelación y pesaje" : "Leveling and weighing",
    },
    {
      code: "ATA 09",
      category: locale === "es" ? "Remolque" : "Towing",
      description: locale === "es" ? "Remolque y rodaje" : "Towing and rolling",
    },
    {
      code: "ATA 10",
      category: locale === "es" ? "Estacionamiento" : "Parking",
      description: locale === "es" ? "Estacionamiento, amarre y almacenaje" : "Parking, mooring, and storage",
    },
    {
      code: "ATA 11",
      category: locale === "es" ? "Placas" : "Plates",
      description: locale === "es" ? "Placas y rótulos" : "Plates and labels",
    },
    {
      code: "ATA 12",
      category: locale === "es" ? "Servicio" : "Service",
      description: locale === "es" ? "Servicio general" : "General service",
    },
    {
      code: "ATA 20",
      category: locale === "es" ? "Prácticas" : "Practices",
      description: locale === "es" ? "Prácticas estándar - Fuselaje" : "Standard practices - Fuselage",
    },
    {
      code: "ATA 21",
      category: locale === "es" ? "Aire" : "Air",
      description: locale === "es" ? "Aire acondicionado" : "Air conditioning",
    },
    {
      code: "ATA 22",
      category: locale === "es" ? "Piloto" : "Pilot",
      description: locale === "es" ? "Sistema de piloto automático" : "Automatic pilot system",
    },
    {
      code: "ATA 23",
      category: locale === "es" ? "Comunicaciones" : "Communications",
      description: locale === "es" ? "Comunicaciones" : "Communications",
    },
    {
      code: "ATA 24",
      category: locale === "es" ? "Energía" : "Energy",
      description: locale === "es" ? "Sistema de energía eléctrica" : "Electric energy system",
    },
    {
      code: "ATA 25",
      category: locale === "es" ? "Equipo" : "Equipment",
      description: locale === "es" ? "Equipo y accesorios" : "Equipment and accessories",
    },
    {
      code: "ATA 26",
      category: locale === "es" ? "Protección" : "Protection",
      description: locale === "es" ? "Protección contra fuego" : "Fire protection",
    },
    {
      code: "ATA 27",
      category: locale === "es" ? "Controles" : "Controls",
      description: locale === "es" ? "Controles de vuelo" : "Flight controls",
    },
    {
      code: "ATA 28",
      category: locale === "es" ? "Combustible" : "Fuel",
      description: locale === "es" ? "Sistema de combustible" : "Fuel system",
    },
    {
      code: "ATA 29",
      category: locale === "es" ? "Hidráulico" : "Hydraulic",
      description: locale === "es" ? "Sistema hidráulico" : "Hydraulic system",
    },
    {
      code: "ATA 30",
      category: locale === "es" ? "Hielo" : "Ice",
      description: locale === "es" ? "Protección contra hielo y lluvia" : "Protection against ice and rain",
    },
    {
      code: "ATA 31",
      category: locale === "es" ? "Indicadores" : "Indicators",
      description: locale === "es" ? "Sistemas de indicación/registro" : "Indication/registration systems",
    },
    {
      code: "ATA 32",
      category: locale === "es" ? "Tren" : "Train",
      description: locale === "es" ? "Tren de aterrizaje" : "Landing gear",
    },
    {
      code: "ATA 33",
      category: locale === "es" ? "Luces" : "Lights",
      description: locale === "es" ? "Luces" : "Lights",
    },
    {
      code: "ATA 34",
      category: locale === "es" ? "Navegación" : "Navigation",
      description: locale === "es" ? "Navegación" : "Navigation",
    },
    {
      code: "ATA 35",
      category: locale === "es" ? "Oxígeno" : "Oxygen",
      description: locale === "es" ? "Sistema de oxígeno" : "Oxygen system",
    },
    {
      code: "ATA 36",
      category: locale === "es" ? "Neumático" : "Tire",
      description: locale === "es" ? "Sistema neumático" : "Tire system",
    },
    {
      code: "ATA 38",
      category: locale === "es" ? "Agua" : "Water",
      description: locale === "es" ? "Agua y desperdicios" : "Water and waste",
    },
    {
      code: "ATA 45",
      category: locale === "es" ? "Diagnóstico" : "Diagnostic",
      description: locale === "es" ? "Sistema central de mantenimiento" : "Central maintenance system",
    },
    {
      code: "ATA 49",
      category: locale === "es" ? "APU" : "APU",
      description: locale === "es" ? "Unidad de poder auxiliar" : "Auxiliary power unit",
    },
    {
      code: "ATA 51",
      category: locale === "es" ? "Estructuras" : "Structures",
      description: locale === "es" ? "Estructuras y prácticas estándar" : "Structures and standard practices",
    },
    {
      code: "ATA 52",
      category: locale === "es" ? "Puertas" : "Doors",
      description: locale === "es" ? "Puertas" : "Doors",
    },
    {
      code: "ATA 53",
      category: locale === "es" ? "Fuselaje" : "Fuselage",
      description: locale === "es" ? "Fuselaje" : "Fuselage",
    },
    {
      code: "ATA 54",
      category: locale === "es" ? "Góndolas" : "Gondolas",
      description: locale === "es" ? "Góndolas y pilones" : "Gondolas and pods",
    },
    {
      code: "ATA 55",
      category: locale === "es" ? "Estabilizadores" : "Stabilizers",
      description: locale === "es" ? "Estabilizadores" : "Stabilizers",
    },
    {
      code: "ATA 56",
      category: locale === "es" ? "Ventanas" : "Windows",
      description: locale === "es" ? "Ventanas" : "Windows",
    },
    { code: "ATA 57", category: locale === "es" ? "Alas" : "Wings", description: locale === "es" ? "Alas" : "Wings" },
    {
      code: "ATA 70",
      category: locale === "es" ? "Motor" : "Engine",
      description: locale === "es" ? "Motor estándar" : "Standard engine",
    },
    {
      code: "ATA 71",
      category: locale === "es" ? "Planta" : "Plant",
      description: locale === "es" ? "Planta motriz" : "Propulsion plant",
    },
    {
      code: "ATA 80",
      category: locale === "es" ? "Arranque" : "Start",
      description: locale === "es" ? "Sistema de arranque" : "Start system",
    },
  ]

  const providersData = [
    {
      rfc: "PROV001234567",
      name: "Talleres Automotrices del Norte S.A.",
      services: "Mantenimiento, Refacciones",
      rating: 4.5,
    },
    { rfc: "PROV002345678", name: "Servicios Mecánicos Integrales", services: "Reparación, Diagnóstico", rating: 4.8 },
    { rfc: "PROV003456789", name: "Autopartes y Servicios Premium", services: "Refacciones, Garantía", rating: 4.2 },
  ]

  const assetsData = [
    {
      id: "VH001",
      type: locale === "es" ? "Vehículo" : "Vehicle",
      model: "Ford F-150",
      year: 2023,
      location: "CDMX",
      status: locale === "es" ? "Activo" : "Active",
    },
    {
      id: "VH002",
      type: locale === "es" ? "Vehículo" : "Vehicle",
      model: "Chevrolet Silverado",
      year: 2022,
      location: "Guadalajara",
      status: locale === "es" ? "Activo" : "Active",
    },
    {
      id: "GPS015",
      type: locale === "es" ? "GPS" : "GPS",
      model: "Garmin Fleet 790",
      year: 2024,
      location: "CDMX",
      status: locale === "es" ? "Activo" : "Active",
    },
  ]

  const pricesServicesData = [
    {
      code: "SRV-001",
      service: locale === "es" ? "Cambio de aceite y filtro" : "Oil change and filter",
      category: locale === "es" ? "Mantenimiento Preventivo" : "Preventive Maintenance",
      price: 850.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-002",
      service: locale === "es" ? "Alineación y balanceo" : "Alignment and balancing",
      category: locale === "es" ? "Mantenimiento Preventivo" : "Preventive Maintenance",
      price: 450.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-003",
      service: locale === "es" ? "Cambio de frenos (juego completo)" : "Complete brake change",
      category: locale === "es" ? "Reparación" : "Repair",
      price: 3200.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-004",
      service: locale === "es" ? "Revisión de 10,000 km" : "10,000 km review",
      category: locale === "es" ? "Mantenimiento Preventivo" : "Preventive Maintenance",
      price: 1500.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-005",
      service: locale === "es" ? "Revisión de 20,000 km" : "20,000 km review",
      category: locale === "es" ? "Mantenimiento Preventivo" : "Preventive Maintenance",
      price: 2800.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-006",
      service: locale === "es" ? "Cambio de transmisión" : "Transmission change",
      category: locale === "es" ? "Reparación Mayor" : "Major Repair",
      price: 8500.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-007",
      service: locale === "es" ? "Afinación mayor" : "Major tuning",
      category: locale === "es" ? "Mantenimiento Preventivo" : "Preventive Maintenance",
      price: 2200.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-008",
      service: locale === "es" ? "Reparación de motor" : "Engine repair",
      category: locale === "es" ? "Reparación Mayor" : "Major Repair",
      price: 15000.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-009",
      service: locale === "es" ? "Cambio de batería" : "Battery change",
      category: locale === "es" ? "Mantenimiento Correctivo" : "Corrective Maintenance",
      price: 1800.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-010",
      service: locale === "es" ? "Servicio de aire acondicionado" : "Air conditioning service",
      category: locale === "es" ? "Mantenimiento Correctivo" : "Corrective Maintenance",
      price: 1200.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-011",
      service: locale === "es" ? "Cambio de llantas (juego 4)" : "Change of 4 wheels set",
      category: locale === "es" ? "Refacciones" : "Spares",
      price: 6800.0,
      currency: "MXN",
      unit: locale === "es" ? "Juego" : "Set",
    },
    {
      code: "SRV-012",
      service: locale === "es" ? "Reparación de suspensión" : "Suspension repair",
      category: locale === "es" ? "Reparación" : "Repair",
      price: 4500.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-013",
      service: locale === "es" ? "Cambio de clutch" : "Clutch change",
      category: locale === "es" ? "Reparación Mayor" : "Major Repair",
      price: 5500.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-014",
      service: locale === "es" ? "Lavado completo exterior/interior" : "Full exterior/interior wash",
      category: locale === "es" ? "Estética" : "Aesthetics",
      price: 350.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-015",
      service: locale === "es" ? "Pulido y encerado" : "Polishing and waxing",
      category: locale === "es" ? "Estética" : "Aesthetics",
      price: 800.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-016",
      service: locale === "es" ? "Diagnóstico electrónico" : "Electronic diagnosis",
      category: locale === "es" ? "Diagnóstico" : "Diagnosis",
      price: 450.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-017",
      service: locale === "es" ? "Cambio de bujías" : "Spark plug change",
      category: locale === "es" ? "Mantenimiento Preventivo" : "Preventive Maintenance",
      price: 650.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-018",
      service: locale === "es" ? "Cambio de banda de distribución" : "Timing belt change",
      category: locale === "es" ? "Mantenimiento Preventivo" : "Preventive Maintenance",
      price: 3800.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-019",
      service: locale === "es" ? "Reparación de dirección hidráulica" : "Hydraulic steering repair",
      category: locale === "es" ? "Reparación" : "Repair",
      price: 3200.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
    {
      code: "SRV-020",
      service: locale === "es" ? "Hojalatería y pintura menor" : "Minor bodywork and painting",
      category: locale === "es" ? "Carrocería" : "Bodywork",
      price: 4500.0,
      currency: "MXN",
      unit: locale === "es" ? "Servicio" : "Service",
    },
  ]

  // Determinar qué datos mostrar basado en el catálogo
  let tableData: any[] = []
  let tableColumns: { key: string; label: string }[] = []

  if (catalog.name.includes("ATA")) {
    tableData = localTableData.length > 0 ? localTableData : ataCodesData
    tableColumns = [
      { key: "code", label: locale === "es" ? "Código" : "Code" },
      { key: "category", label: locale === "es" ? "Categoría" : "Category" },
      { key: "description", label: locale === "es" ? "Descripción" : "Description" },
    ]
  } else if (catalog.name.includes("Precios")) {
    tableData = localTableData.length > 0 ? localTableData : pricesServicesData
    tableColumns = [
      { key: "code", label: locale === "es" ? "Código" : "Code" },
      { key: "service", label: locale === "es" ? "Servicio" : "Service" },
      { key: "category", label: locale === "es" ? "Categoría" : "Category" },
      { key: "price", label: locale === "es" ? "Precio" : "Price" },
      { key: "currency", label: locale === "es" ? "Moneda" : "Currency" },
      { key: "unit", label: locale === "es" ? "Unidad" : "Unit" },
    ]
  } else if (catalog.name.includes("Proveedores")) {
    tableData = localTableData.length > 0 ? localTableData : providersData
    tableColumns = [
      { key: "rfc", label: locale === "es" ? "RFC" : "RFC" },
      { key: "name", label: locale === "es" ? "Razón Social" : "Business Name" },
      { key: "services", label: locale === "es" ? "Servicios" : "Services" },
      { key: "rating", label: locale === "es" ? "Rating" : "Rating" },
    ]
  } else if (catalog.name.includes("Activos")) {
    tableData = localTableData.length > 0 ? localTableData : assetsData
    tableColumns = [
      { key: "id", label: locale === "es" ? "ID" : "ID" },
      { key: "type", label: locale === "es" ? "Tipo" : "Type" },
      { key: "model", label: locale === "es" ? "Modelo" : "Model" },
      { key: "year", label: locale === "es" ? "Año" : "Year" },
      { key: "location", label: locale === "es" ? "Ubicación" : "Location" },
      { key: "status", label: locale === "es" ? "Estado" : "Status" },
    ]
  }

  const handleAddRecord = (newRecord: any) => {
    if (localTableData.length === 0) {
      // Primera vez: clonar los datos originales y agregar el nuevo
      if (catalog.name.includes("ATA")) {
        setLocalTableData([...ataCodesData, newRecord])
      } else if (catalog.name.includes("Precios")) {
        setLocalTableData([...pricesServicesData, { ...newRecord, price: Number.parseFloat(newRecord.price) }])
      } else if (catalog.name.includes("Proveedores")) {
        setLocalTableData([...providersData, { ...newRecord, rating: Number.parseFloat(newRecord.rating || "0") }])
      } else if (catalog.name.includes("Activos")) {
        setLocalTableData([...assetsData, { ...newRecord, year: Number.parseInt(newRecord.year) }])
      }
    } else {
      // Agregar al estado local existente
      if (catalog.name.includes("Precios")) {
        setLocalTableData([...localTableData, { ...newRecord, price: Number.parseFloat(newRecord.price) }])
      } else if (catalog.name.includes("Proveedores")) {
        setLocalTableData([...localTableData, { ...newRecord, rating: Number.parseFloat(newRecord.rating || "0") }])
      } else if (catalog.name.includes("Activos")) {
        setLocalTableData([...localTableData, { ...newRecord, year: Number.parseInt(newRecord.year) }])
      } else {
        setLocalTableData([...localTableData, newRecord])
      }
    }
  }

  const handleEditRecord = (index: number) => {
    setSelectedRecord(tableData[index])
    setSelectedRecordIndex(index)
    setShowEditRecordModal(true)
  }

  const handleUpdateRecord = (updatedRecord: any) => {
    // Initialize local data if first edit
    if (localTableData.length === 0) {
      if (catalog.name.includes("ATA")) {
        const newData = [...ataCodesData]
        newData[selectedRecordIndex] = updatedRecord
        setLocalTableData(newData)
      } else if (catalog.name.includes("Precios")) {
        const newData = [...pricesServicesData]
        newData[selectedRecordIndex] = { ...updatedRecord, price: Number.parseFloat(updatedRecord.price) }
        setLocalTableData(newData)
      } else if (catalog.name.includes("Proveedores")) {
        const newData = [...providersData]
        newData[selectedRecordIndex] = {
          ...updatedRecord,
          rating: Number.parseFloat(updatedRecord.rating || "0"),
        }
        setLocalTableData(newData)
      } else if (catalog.name.includes("Activos")) {
        const newData = [...assetsData]
        newData[selectedRecordIndex] = { ...updatedRecord, year: Number.parseInt(updatedRecord.year) }
        setLocalTableData(newData)
      }
    } else {
      // Update existing local data
      const newData = [...localTableData]
      if (catalog.name.includes("Precios")) {
        newData[selectedRecordIndex] = { ...updatedRecord, price: Number.parseFloat(updatedRecord.price) }
      } else if (catalog.name.includes("Proveedores")) {
        newData[selectedRecordIndex] = {
          ...updatedRecord,
          rating: Number.parseFloat(updatedRecord.rating || "0"),
        }
      } else if (catalog.name.includes("Activos")) {
        newData[selectedRecordIndex] = { ...updatedRecord, year: Number.parseInt(updatedRecord.year) }
      } else {
        newData[selectedRecordIndex] = updatedRecord
      }
      setLocalTableData(newData)
    }
  }

  const handleDeleteRecord = (index: number) => {
    if (
      confirm(
        locale === "es"
          ? "¿Estás seguro de que deseas eliminar este registro?"
          : "Are you sure you want to delete this record?",
      )
    ) {
      if (localTableData.length === 0) {
        // Initialize local data without the deleted record
        if (catalog.name.includes("ATA")) {
          setLocalTableData(ataCodesData.filter((_, i) => i !== index))
        } else if (catalog.name.includes("Precios")) {
          setLocalTableData(pricesServicesData.filter((_, i) => i !== index))
        } else if (catalog.name.includes("Proveedores")) {
          setLocalTableData(providersData.filter((_, i) => i !== index))
        } else if (catalog.name.includes("Activos")) {
          setLocalTableData(assetsData.filter((_, i) => i !== index))
        }
      } else {
        // Remove from existing local data
        setLocalTableData(localTableData.filter((_, i) => i !== index))
      }
    }
  }

  const handleExportDetailToExcel = () => {
    if (tableData.length === 0 || tableColumns.length === 0) return

    // Create CSV headers
    const headers = tableColumns.map((col) => col.label)

    // Create CSV rows
    const rows = tableData.map((row) =>
      tableColumns.map((col) => {
        const value = row[col.key]
        if (col.key === "price" && typeof value === "number") {
          return value.toFixed(2)
        }
        return String(value || "")
      }),
    )

    const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

    // Create blob and download
    const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    const fileName = catalog.name.replace(/[^a-z0-9]/gi, "_").toLowerCase()
    link.setAttribute("href", url)
    link.setAttribute("download", `${fileName}_${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center overflow-y-auto p-2 sm:p-4">
        <div className="bg-white rounded-lg shadow-xl w-full max-w-7xl my-4 sm:my-8">
          {/* Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
            <div className="flex-1 min-w-0 pr-4">
              <h2 className="text-lg sm:text-xl font-semibold text-[#222] truncate">{catalog.name}</h2>
              <p className="text-xs sm:text-sm text-[#555] mt-1 line-clamp-2">{catalog.description}</p>
            </div>
            <Button onClick={onClose} variant="ghost" size="sm" className="text-[#555] flex-shrink-0">
              <X className="w-5 h-5" />
            </Button>
          </div>

          {/* Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 sm:p-4 bg-gray-50 border-b border-gray-200">
            <div className="flex gap-2 flex-wrap">
              <Button
                onClick={() => setShowAddRecordModal(true)}
                size="sm"
                className="bg-[#D60000] hover:bg-[#A31212] text-white text-xs sm:text-sm"
              >
                <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                {t("detail.addRecord", locale)}
              </Button>
              <Button
                onClick={handleExportDetailToExcel}
                size="sm"
                variant="outline"
                className="text-xs sm:text-sm text-[#555] bg-white"
              >
                <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                {t("detail.exportExcel", locale)}
              </Button>
            </div>
            <div className="text-xs sm:text-sm text-[#555]">
              {t("detail.totalRecords", locale)}: <span className="font-semibold">{tableData.length}</span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto" style={{ maxHeight: "60vh" }}>
            <table className="w-full">
              <thead className="bg-gray-100 sticky top-0">
                <tr>
                  {tableColumns.map((col) => (
                    <th
                      key={col.key}
                      className="px-3 sm:px-6 py-2 sm:py-3 text-left text-xs font-semibold text-[#555] uppercase tracking-wider whitespace-nowrap"
                    >
                      {col.label}
                    </th>
                  ))}
                  <th className="px-3 sm:px-6 py-2 sm:py-3 text-right text-xs font-semibold text-[#555] uppercase tracking-wider whitespace-nowrap">
                    {locale === "es" ? "Acciones" : "Actions"}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {tableData.map((row, index) => (
                  <tr key={index} className="hover:bg-gray-50 transition-colors">
                    {tableColumns.map((col) => (
                      <td
                        key={col.key}
                        className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-[#222] whitespace-nowrap"
                      >
                        {col.key === "rating" ? (
                          <span className="flex items-center gap-1">
                            <span className="text-yellow-500">★</span>
                            {row[col.key]}
                          </span>
                        ) : col.key === "price" ? (
                          <span className="font-semibold">
                            ${row[col.key].toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                          </span>
                        ) : (
                          row[col.key]
                        )}
                      </td>
                    ))}
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-right">
                      <div className="flex items-center justify-end gap-1 sm:gap-2">
                        <Button
                          onClick={() => handleEditRecord(index)}
                          size="sm"
                          variant="ghost"
                          className="text-[#555] hover:text-[#D60000] h-8 w-8 p-0"
                        >
                          <Edit className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                        <Button
                          onClick={() => handleDeleteRecord(index)}
                          size="sm"
                          variant="ghost"
                          className="text-[#555] hover:text-red-600 h-8 w-8 p-0"
                        >
                          <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 sm:p-4 border-t border-gray-200 bg-gray-50">
            <div className="text-xs sm:text-sm text-[#555] text-center sm:text-left">
              {t("detail.showing", locale)} {tableData.length} {t("detail.of", locale)} {catalog.items}{" "}
              {t("catalog.records", locale)}
            </div>
            <Button onClick={onClose} variant="outline" className="text-xs sm:text-sm text-[#555] bg-white">
              {t("detail.close", locale)}
            </Button>
          </div>
        </div>
      </div>

      {showAddRecordModal && (
        <CatalogRecordFormModal
          catalogName={catalog.name}
          onClose={() => setShowAddRecordModal(false)}
          onSubmit={handleAddRecord}
        />
      )}

      {showEditRecordModal && selectedRecord && (
        <CatalogRecordEditModal
          catalogName={catalog.name}
          record={selectedRecord}
          onClose={() => {
            setShowEditRecordModal(false)
            setSelectedRecord(null)
            setSelectedRecordIndex(-1)
          }}
          onSubmit={handleUpdateRecord}
        />
      )}
    </>
  )
}
