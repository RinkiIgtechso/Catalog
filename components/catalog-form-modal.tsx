"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

interface CatalogFormModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CatalogFormModal({ isOpen, onClose }: CatalogFormModalProps) {
  const { locale } = useLocale()
  const [formData, setFormData] = useState({
    name: "",
    type: "",
    description: "",
  })

  if (!isOpen) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Form submitted with data:", formData)
    alert(locale === "es" ? `Catálogo creado: ${formData.name}` : `Catalog created: ${formData.name}`)
    onClose()
    setFormData({ name: "", type: "", description: "" })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-semibold text-[#222]">
            {locale === "es" ? "Agregar Nuevo Catálogo" : "Add New Catalog"}
          </h2>
          <button onClick={onClose} className="text-[#888] hover:text-[#222] transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4 sm:space-y-6">
          <div className="space-y-4">
            <div>
              <Label htmlFor="catalog-name" className="text-sm font-medium text-[#222]">
                {t("form.name", locale)} *
              </Label>
              <Input
                id="catalog-name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={locale === "es" ? "Ej: Catálogo de Responsables" : "E.g: Responsibles Catalog"}
                required
                className="mt-1.5"
              />
            </div>

            <div>
              <Label htmlFor="catalog-type" className="text-sm font-medium text-[#222]">
                {t("form.type", locale)} *
              </Label>
              <Select
                value={formData.type}
                onValueChange={(value) => setFormData({ ...formData, type: value })}
                required
              >
                <SelectTrigger id="catalog-type" className="mt-1.5">
                  <SelectValue placeholder={t("filters.select", locale)} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="activos">{locale === "es" ? "Activos" : "Assets"}</SelectItem>
                  <SelectItem value="proveedores">{locale === "es" ? "Proveedores" : "Providers"}</SelectItem>
                  <SelectItem value="precios">
                    {locale === "es" ? "Precios y Servicios" : "Prices & Services"}
                  </SelectItem>
                  <SelectItem value="ata">{locale === "es" ? "Códigos ATA" : "ATA Codes"}</SelectItem>
                  <SelectItem value="ubicaciones">{locale === "es" ? "Ubicaciones" : "Locations"}</SelectItem>
                  <SelectItem value="centros">{locale === "es" ? "Centros de Costo" : "Cost Centers"}</SelectItem>
                  <SelectItem value="responsables">{locale === "es" ? "Responsables" : "Responsibles"}</SelectItem>
                  <SelectItem value="servicios">{locale === "es" ? "Tipos de Servicio" : "Service Types"}</SelectItem>
                  <SelectItem value="refacciones">{locale === "es" ? "Refacciones" : "Parts"}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="catalog-description" className="text-sm font-medium text-[#222]">
                {t("form.description", locale)}
              </Label>
              <textarea
                id="catalog-description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder={
                  locale === "es"
                    ? "Describe el propósito y contenido del catálogo..."
                    : "Describe the purpose and content of the catalog..."
                }
                rows={4}
                className="mt-1.5 w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D60000] focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="flex-1 text-xs sm:text-sm text-[#555] bg-transparent"
            >
              {t("action.cancel", locale)}
            </Button>
            <Button type="submit" className="flex-1 text-xs sm:text-sm bg-[#D60000] hover:bg-[#A31212] text-white">
              {locale === "es" ? "Crear Catálogo" : "Create Catalog"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
