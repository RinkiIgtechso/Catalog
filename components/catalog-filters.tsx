"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

interface CatalogFiltersProps {
  onApplyFilters: (filters: FilterState) => void
}

export interface FilterState {
  tipo: string
  estado: string
  responsable: string
  fecha: string
}

export function CatalogFilters({ onApplyFilters }: CatalogFiltersProps) {
  const { locale } = useLocale()
  const [filters, setFilters] = useState<FilterState>({
    tipo: "",
    estado: "",
    responsable: "",
    fecha: "",
  })

  const handleFilterChange = (field: keyof FilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [field]: value }))
  }

  const handleApplyFilters = () => {
    onApplyFilters(filters)
  }

  const handleReset = () => {
    const resetFilters = {
      tipo: "",
      estado: "",
      responsable: "",
      fecha: "",
    }
    setFilters(resetFilters)
    onApplyFilters(resetFilters)
  }

  return (
    <div className="bg-white rounded-xl p-4 sm:p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <svg className="w-5 h-5 text-[#222]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
          />
        </svg>
        <h2 className="text-base sm:text-lg font-semibold text-[#222]">{t("filters.title", locale)}</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4">
        <div className="relative">
          <select
            value={filters.tipo}
            onChange={(e) => handleFilterChange("tipo", e.target.value)}
            className="w-full px-3 sm:px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-[#555] appearance-none cursor-pointer hover:border-gray-300"
          >
            <option value="">{t("filters.type", locale)}</option>
            <option value="activos">{locale === "es" ? "Activos" : "Assets"}</option>
            <option value="proveedores">{locale === "es" ? "Proveedores" : "Providers"}</option>
            <option value="precios">{locale === "es" ? "Precios y Servicios" : "Prices & Services"}</option>
            <option value="ata">{locale === "es" ? "Códigos ATA" : "ATA Codes"}</option>
            <option value="ubicaciones">{locale === "es" ? "Ubicaciones" : "Locations"}</option>
            <option value="centros">{locale === "es" ? "Centros de Costo" : "Cost Centers"}</option>
            <option value="responsables">{locale === "es" ? "Responsables" : "Responsibles"}</option>
            <option value="servicios">{locale === "es" ? "Tipos de Servicio" : "Service Types"}</option>
            <option value="refacciones">{locale === "es" ? "Refacciones" : "Parts"}</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555] pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={filters.estado}
            onChange={(e) => handleFilterChange("estado", e.target.value)}
            className="w-full px-3 sm:px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-[#555] appearance-none cursor-pointer hover:border-gray-300"
          >
            <option value="">{t("filters.status", locale)}</option>
            <option value="active">{t("status.active", locale)}</option>
            <option value="pending">{t("status.pending", locale)}</option>
            <option value="inactivo">{t("status.inactive", locale)}</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555] pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={filters.responsable}
            onChange={(e) => handleFilterChange("responsable", e.target.value)}
            className="w-full px-3 sm:px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-[#555] appearance-none cursor-pointer hover:border-gray-300"
          >
            <option value="">{t("filters.responsible", locale)}</option>
            <option value="admin">{locale === "es" ? "Administrador" : "Administrator"}</option>
            <option value="manager">{locale === "es" ? "Gerente" : "Manager"}</option>
            <option value="operator">{locale === "es" ? "Operador" : "Operator"}</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555] pointer-events-none" />
        </div>

        <div className="relative">
          <select
            value={filters.fecha}
            onChange={(e) => handleFilterChange("fecha", e.target.value)}
            className="w-full px-3 sm:px-4 py-2.5 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-[#555] appearance-none cursor-pointer hover:border-gray-300"
          >
            <option value="">{t("filters.date", locale)}</option>
            <option value="today">{locale === "es" ? "Hoy" : "Today"}</option>
            <option value="week">{locale === "es" ? "Esta Semana" : "This Week"}</option>
            <option value="month">{locale === "es" ? "Este Mes" : "This Month"}</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555] pointer-events-none" />
        </div>

        <div className="flex gap-2 sm:col-span-2 lg:col-span-1">
          <Button
            onClick={handleApplyFilters}
            className="flex-1 bg-[#D60000] hover:bg-[#A31212] text-white font-medium text-xs sm:text-sm"
          >
            {t("filters.apply", locale)}
          </Button>
          <Button
            onClick={handleReset}
            variant="outline"
            className="px-3 sm:px-4 text-xs sm:text-sm text-[#555] hover:bg-gray-50 bg-transparent"
          >
            {t("filters.reset", locale)}
          </Button>
        </div>
      </div>
    </div>
  )
}
