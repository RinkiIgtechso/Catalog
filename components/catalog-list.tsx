"use client"

import { useState } from "react"
import { Edit, GitBranch, RefreshCw, Plus, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CatalogFormModal } from "@/components/catalog-form-modal"
import { CatalogEditModal } from "@/components/catalog-edit-modal"
import { CatalogDependenciesModal } from "@/components/catalog-dependencies-modal"
import { CatalogDetailView } from "@/components/catalog-detail-view"
import type { FilterState } from "@/components/catalog-filters"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

interface CatalogListProps {
  filters?: FilterState
}

export function CatalogList({ filters }: CatalogListProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [isDependenciesModalOpen, setIsDependenciesModalOpen] = useState(false)
  const [isDetailViewOpen, setIsDetailViewOpen] = useState(false)
  const [selectedCatalog, setSelectedCatalog] = useState<any>(null)
  const [syncingCatalog, setSyncingCatalog] = useState<number | null>(null)
  const [syncingAll, setSyncingAll] = useState(false)
  const { locale } = useLocale()

  const allCatalogs = [
    {
      name: locale === "es" ? "Catálogo de Activos" : "Assets Catalog",
      description:
        locale === "es"
          ? "Vehículos, maquinaria, herramientas, GPS y equipo especial"
          : "Vehicles, machinery, tools, GPS and special equipment",
      lastUpdate: "10 Nov 2025, 09:30",
      status: "active",
      items: 65,
      type: "activos",
      responsable: "admin",
      dateCategory: "today",
    },
    {
      name: locale === "es" ? "Catálogo de Proveedores" : "Providers Catalog",
      description:
        locale === "es"
          ? "RFC, razón social, servicios autorizados y rating"
          : "RFC, company name, authorized services and rating",
      lastUpdate: "09 Nov 2025, 15:45",
      status: "active",
      items: 23,
      type: "proveedores",
      responsable: "manager",
      dateCategory: "week",
    },
    {
      name: locale === "es" ? "Catálogo de Precios y Servicios" : "Prices & Services Catalog",
      description: locale === "es" ? "Tarifas por tipo de vehículo y proveedor" : "Rates by vehicle type and provider",
      lastUpdate: "10 Nov 2025, 08:15",
      status: "pending",
      items: 142,
      type: "precios",
      responsable: "admin",
      dateCategory: "today",
    },
    {
      name: locale === "es" ? "Catálogo de Códigos ATA" : "ATA Codes Catalog",
      description:
        locale === "es" ? "Sistema de códigos estándar para mantenimiento" : "Standard maintenance code system",
      lastUpdate: "08 Nov 2025, 14:20",
      status: "active",
      items: 40,
      type: "ata",
      responsable: "operator",
      dateCategory: "week",
    },
    {
      name: locale === "es" ? "Catálogo de Ubicaciones" : "Locations Catalog",
      description:
        locale === "es" ? "País, estado, ciudad, taller y zonas" : "Country, state, city, workshop and zones",
      lastUpdate: "10 Nov 2025, 10:30",
      status: "active",
      items: 12,
      type: "ubicaciones",
      responsable: "admin",
      dateCategory: "today",
    },
    {
      name: locale === "es" ? "Catálogo de Centros de Costo" : "Cost Centers Catalog",
      description: locale === "es" ? "Códigos, descripciones y responsables" : "Codes, descriptions and responsibles",
      lastUpdate: "07 Nov 2025, 11:00",
      status: "pending",
      items: 8,
      type: "centros",
      responsable: "manager",
      dateCategory: "month",
    },
  ]

  const catalogs = allCatalogs.filter((catalog) => {
    if (!filters) return true

    // Filter by type
    if (filters.tipo && catalog.type !== filters.tipo) return false

    // Filter by status
    if (filters.estado && catalog.status !== filters.estado) return false

    // Filter by responsable
    if (filters.responsable && catalog.responsable !== filters.responsable) return false

    // Filter by date
    if (filters.fecha && catalog.dateCategory !== filters.fecha) return false

    return true
  })

  const handleEdit = (catalog: any) => {
    setSelectedCatalog(catalog)
    setIsEditModalOpen(true)
  }

  const handleDependencies = (catalog: any) => {
    setSelectedCatalog(catalog)
    setIsDependenciesModalOpen(true)
  }

  const handleSync = (index: number, catalogName: string) => {
    setSyncingCatalog(index)
    setTimeout(() => {
      setSyncingCatalog(null)
      alert(`Catálogo "${catalogName}" sincronizado correctamente`)
    }, 2000)
  }

  const handleViewCatalog = (catalog: any) => {
    setSelectedCatalog(catalog)
    setIsDetailViewOpen(true)
  }

  const handleExportToExcel = () => {
    // Create CSV data
    const headers = ["Nombre", "Descripción", "Estado", "Registros", "Última Actualización"]
    const rows = catalogs.map((catalog) => [
      catalog.name,
      catalog.description,
      catalog.status === "active" ? "Activo" : "Pendiente",
      catalog.items.toString(),
      catalog.lastUpdate,
    ])

    const csvContent = [headers, ...rows].map((row) => row.map((cell) => `"${cell}"`).join(",")).join("\n")

    // Create blob and download
    const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `catalogos_${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const handleSyncAll = () => {
    setSyncingAll(true)
    setTimeout(() => {
      setSyncingAll(false)
      alert(`Todos los catálogos (${catalogs.length}) han sido validados y sincronizados correctamente`)
    }, 3000)
  }

  return (
    <>
      <div className="bg-white rounded-xl shadow-sm">
        <div className="p-4 sm:p-6 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
            <h2 className="text-base sm:text-lg font-semibold text-[#222]">
              {t("catalog.list", locale)}{" "}
              {catalogs.length !== allCatalogs.length &&
                `(${catalogs.length} ${locale === "es" ? "de" : "of"} ${allCatalogs.length})`}
            </h2>
            <div className="flex gap-2 flex-wrap">
              <Button
                onClick={() => setIsModalOpen(true)}
                className="bg-[#D60000] hover:bg-[#A31212] text-white text-xs sm:text-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                {t("catalog.add", locale)}
              </Button>
              <Button
                onClick={handleExportToExcel}
                variant="outline"
                className="text-xs sm:text-sm text-[#555] bg-transparent"
              >
                {t("catalog.export", locale)}
              </Button>
            </div>
          </div>
        </div>

        {catalogs.length === 0 ? (
          <div className="p-12 text-center">
            <p className="text-[#888] text-xs sm:text-sm">
              {locale === "es"
                ? "No se encontraron catálogos que coincidan con los filtros aplicados"
                : "No catalogs found matching the applied filters"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {catalogs.map((catalog, index) => (
              <div key={index} className="p-4 sm:p-6 hover:bg-gray-50 transition-colors">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 lg:gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 sm:gap-3 mb-2 flex-wrap">
                      <h3
                        onClick={() => handleViewCatalog(catalog)}
                        className="font-semibold text-sm sm:text-base text-[#222] cursor-pointer hover:text-[#D60000] transition-colors break-words"
                      >
                        {catalog.name}
                      </h3>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${
                          catalog.status === "active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {catalog.status === "active" ? t("status.active", locale) : t("status.pending", locale)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#555] mb-2">{catalog.description}</p>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-[#888]">
                      <span>
                        {locale === "es" ? "Última actualización" : "Last update"}: {catalog.lastUpdate}
                      </span>
                      <span className="hidden sm:inline">•</span>
                      <span>
                        {catalog.items} {t("catalog.records", locale)}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-wrap lg:flex-nowrap">
                    <Button
                      onClick={() => handleEdit(catalog)}
                      variant="outline"
                      size="sm"
                      className="text-xs sm:text-sm text-[#555] bg-transparent flex-1 sm:flex-initial"
                    >
                      <Edit className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                      <span className="hidden sm:inline">{t("catalog.edit", locale)}</span>
                      <span className="sm:hidden">{locale === "es" ? "Editar" : "Edit"}</span>
                    </Button>
                    <Button
                      onClick={() => handleDependencies(catalog)}
                      variant="outline"
                      size="sm"
                      className="text-xs sm:text-sm text-[#555] bg-transparent flex-1 sm:flex-initial"
                    >
                      <GitBranch className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                      <span className="hidden lg:inline">{t("catalog.dependencies", locale)}</span>
                      <span className="lg:hidden">{locale === "es" ? "Dep" : "Dep"}</span>
                    </Button>
                    <Button
                      onClick={() => handleSync(index, catalog.name)}
                      disabled={syncingCatalog === index}
                      variant="outline"
                      size="sm"
                      className="text-xs sm:text-sm text-[#555] bg-transparent flex-1 sm:flex-initial"
                    >
                      {syncingCatalog === index ? (
                        <Loader2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1 animate-spin" />
                      ) : (
                        <RefreshCw className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                      )}
                      <span className="hidden lg:inline">{t("catalog.sync", locale)}</span>
                      <span className="lg:hidden">{locale === "es" ? "Sync" : "Sync"}</span>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="p-4 sm:p-6 border-t border-gray-200">
          <Button
            onClick={handleSyncAll}
            disabled={syncingAll}
            className="w-full bg-[#D60000] hover:bg-[#A31212] text-white font-medium text-xs sm:text-sm disabled:opacity-70"
          >
            {syncingAll ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                {locale === "es" ? "Sincronizando todos los catálogos..." : "Synchronizing all catalogs..."}
              </>
            ) : (
              t("catalog.syncAll", locale)
            )}
          </Button>
        </div>
      </div>

      <CatalogFormModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <CatalogEditModal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} catalog={selectedCatalog} />
      <CatalogDependenciesModal
        isOpen={isDependenciesModalOpen}
        onClose={() => setIsDependenciesModalOpen(false)}
        catalog={selectedCatalog}
      />
      {isDetailViewOpen && selectedCatalog && (
        <CatalogDetailView catalog={selectedCatalog} onClose={() => setIsDetailViewOpen(false)} />
      )}
    </>
  )
}
