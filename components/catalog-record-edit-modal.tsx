"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

interface CatalogRecordEditModalProps {
  catalogName: string
  record: any
  onClose: () => void
  onSubmit: (updatedRecord: any) => void
}

export function CatalogRecordEditModal({ catalogName, record, onClose, onSubmit }: CatalogRecordEditModalProps) {
  const { locale } = useLocale()
  const [formData, setFormData] = useState({ ...record })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    onClose()
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }))
  }

  // Determinar campos según el tipo de catálogo
  const renderFields = () => {
    if (catalogName.includes("ATA")) {
      return (
        <>
          <div>
            <Label htmlFor="code">{t("form.code", locale)} *</Label>
            <Input
              id="code"
              value={formData.code || ""}
              onChange={(e) => handleChange("code", e.target.value)}
              placeholder="ATA 01"
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="category">{t("form.category", locale)} *</Label>
            <Input
              id="category"
              value={formData.category || ""}
              onChange={(e) => handleChange("category", e.target.value)}
              placeholder={locale === "es" ? "Ej: Mantenimiento" : "E.g: Maintenance"}
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="description">{t("form.description", locale)} *</Label>
            <Input
              id="description"
              value={formData.description || ""}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder={locale === "es" ? "Descripción del código" : "Code description"}
              required
              className="mt-1.5"
            />
          </div>
        </>
      )
    } else if (catalogName.includes("Precios")) {
      return (
        <>
          <div>
            <Label htmlFor="code">{t("form.code", locale)} *</Label>
            <Input
              id="code"
              value={formData.code || ""}
              onChange={(e) => handleChange("code", e.target.value)}
              placeholder="SRV-001"
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="service">{t("form.service", locale)} *</Label>
            <Input
              id="service"
              value={formData.service || ""}
              onChange={(e) => handleChange("service", e.target.value)}
              placeholder={locale === "es" ? "Nombre del servicio" : "Service name"}
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="category">{t("form.category", locale)} *</Label>
            <Input
              id="category"
              value={formData.category || ""}
              onChange={(e) => handleChange("category", e.target.value)}
              placeholder={locale === "es" ? "Ej: Mantenimiento" : "E.g: Maintenance"}
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="price">{t("form.price", locale)} *</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              value={formData.price || ""}
              onChange={(e) => handleChange("price", e.target.value)}
              placeholder="0.00"
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="currency">{t("form.currency", locale)}</Label>
            <Input
              id="currency"
              value={formData.currency || "MXN"}
              onChange={(e) => handleChange("currency", e.target.value)}
              placeholder="MXN"
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="unit">{t("form.unit", locale)}</Label>
            <Input
              id="unit"
              value={formData.unit || "Servicio"}
              onChange={(e) => handleChange("unit", e.target.value)}
              placeholder={locale === "es" ? "Servicio" : "Service"}
              className="mt-1.5"
            />
          </div>
        </>
      )
    } else if (catalogName.includes("Proveedores")) {
      return (
        <>
          <div>
            <Label htmlFor="rfc">RFC *</Label>
            <Input
              id="rfc"
              value={formData.rfc || ""}
              onChange={(e) => handleChange("rfc", e.target.value)}
              placeholder="PROV001234567"
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="name">{locale === "es" ? "Razón Social" : "Business Name"} *</Label>
            <Input
              id="name"
              value={formData.name || ""}
              onChange={(e) => handleChange("name", e.target.value)}
              placeholder={locale === "es" ? "Nombre del proveedor" : "Provider name"}
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="services">{locale === "es" ? "Servicios" : "Services"} *</Label>
            <Input
              id="services"
              value={formData.services || ""}
              onChange={(e) => handleChange("services", e.target.value)}
              placeholder={locale === "es" ? "Mantenimiento, Refacciones" : "Maintenance, Parts"}
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="rating">Rating</Label>
            <Input
              id="rating"
              type="number"
              step="0.1"
              min="0"
              max="5"
              value={formData.rating || ""}
              onChange={(e) => handleChange("rating", e.target.value)}
              placeholder="4.5"
              className="mt-1.5"
            />
          </div>
        </>
      )
    } else if (catalogName.includes("Activos")) {
      return (
        <>
          <div>
            <Label htmlFor="id">ID *</Label>
            <Input
              id="id"
              value={formData.id || ""}
              onChange={(e) => handleChange("id", e.target.value)}
              placeholder="VH001"
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="type">{t("form.type", locale)} *</Label>
            <Input
              id="type"
              value={formData.type || ""}
              onChange={(e) => handleChange("type", e.target.value)}
              placeholder={locale === "es" ? "Vehículo" : "Vehicle"}
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="model">{t("form.model", locale)} *</Label>
            <Input
              id="model"
              value={formData.model || ""}
              onChange={(e) => handleChange("model", e.target.value)}
              placeholder="Ford F-150"
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="year">{t("form.year", locale)} *</Label>
            <Input
              id="year"
              type="number"
              value={formData.year || ""}
              onChange={(e) => handleChange("year", e.target.value)}
              placeholder="2024"
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="location">{t("form.location", locale)} *</Label>
            <Input
              id="location"
              value={formData.location || ""}
              onChange={(e) => handleChange("location", e.target.value)}
              placeholder="CDMX"
              required
              className="mt-1.5"
            />
          </div>
          <div>
            <Label htmlFor="status">{t("form.status", locale)} *</Label>
            <Input
              id="status"
              value={formData.status || ""}
              onChange={(e) => handleChange("status", e.target.value)}
              placeholder={locale === "es" ? "Activo" : "Active"}
              required
              className="mt-1.5"
            />
          </div>
        </>
      )
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[95vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-base sm:text-lg font-semibold text-[#222]">
            {locale === "es" ? "Editar Registro" : "Edit Record"}
          </h3>
          <Button onClick={onClose} variant="ghost" size="sm" className="text-[#555] flex-shrink-0">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{renderFields()}</div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 mt-6 pt-6 border-t border-gray-200">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="text-xs sm:text-sm text-[#555] bg-transparent"
            >
              {t("action.cancel", locale)}
            </Button>
            <Button type="submit" className="text-xs sm:text-sm bg-[#D60000] hover:bg-[#A31212] text-white">
              {locale === "es" ? "Guardar Cambios" : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
