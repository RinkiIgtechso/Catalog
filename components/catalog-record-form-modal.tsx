"use client"

import type React from "react"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

interface CatalogRecordFormModalProps {
  catalogName: string
  onClose: () => void
  onSubmit: (data: any) => void
}

export function CatalogRecordFormModal({ catalogName, onClose, onSubmit }: CatalogRecordFormModalProps) {
  const { locale } = useLocale()
  const [formData, setFormData] = useState<any>({})

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
    onClose()
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev: any) => ({ ...prev, [field]: value }))
  }

  // Renderizar campos según el tipo de catálogo
  const renderFormFields = () => {
    if (catalogName.includes("ATA")) {
      return (
        <>
          <div className="space-y-2">
            <Label htmlFor="code">{locale === "es" ? "Código ATA" : "ATA Code"} *</Label>
            <Input id="code" placeholder="ATA XX" onChange={(e) => handleChange("code", e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">{t("form.category", locale)} *</Label>
            <Input
              id="category"
              placeholder={locale === "es" ? "Ej: Sistema eléctrico" : "E.g: Electrical system"}
              onChange={(e) => handleChange("category", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">{t("form.description", locale)} *</Label>
            <Input
              id="description"
              placeholder={locale === "es" ? "Descripción del código" : "Code description"}
              onChange={(e) => handleChange("description", e.target.value)}
              required
            />
          </div>
        </>
      )
    } else if (catalogName.includes("Precios")) {
      return (
        <>
          <div className="space-y-2">
            <Label htmlFor="code">{t("form.code", locale)} *</Label>
            <Input id="code" placeholder="SRV-XXX" onChange={(e) => handleChange("code", e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="service">{t("form.service", locale)} *</Label>
            <Input
              id="service"
              placeholder={locale === "es" ? "Ej: Cambio de aceite" : "E.g: Oil change"}
              onChange={(e) => handleChange("service", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">{t("form.category", locale)} *</Label>
            <Input
              id="category"
              placeholder={locale === "es" ? "Ej: Mantenimiento Preventivo" : "E.g: Preventive Maintenance"}
              onChange={(e) => handleChange("category", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="price">{t("form.price", locale)} *</Label>
            <Input
              id="price"
              type="number"
              step="0.01"
              placeholder="0.00"
              onChange={(e) => handleChange("price", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="currency">{t("form.currency", locale)} *</Label>
            <Input
              id="currency"
              placeholder="MXN"
              defaultValue="MXN"
              onChange={(e) => handleChange("currency", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="unit">{t("form.unit", locale)} *</Label>
            <Input
              id="unit"
              placeholder={locale === "es" ? "Servicio" : "Service"}
              onChange={(e) => handleChange("unit", e.target.value)}
              required
            />
          </div>
        </>
      )
    } else if (catalogName.includes("Proveedores")) {
      return (
        <>
          <div className="space-y-2">
            <Label htmlFor="rfc">RFC *</Label>
            <Input
              id="rfc"
              placeholder="PROVXXXXXXXXX"
              onChange={(e) => handleChange("rfc", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="name">{locale === "es" ? "Razón Social" : "Business Name"} *</Label>
            <Input
              id="name"
              placeholder={locale === "es" ? "Nombre del proveedor" : "Provider name"}
              onChange={(e) => handleChange("name", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="services">{locale === "es" ? "Servicios" : "Services"} *</Label>
            <Input
              id="services"
              placeholder={locale === "es" ? "Ej: Mantenimiento, Refacciones" : "E.g: Maintenance, Parts"}
              onChange={(e) => handleChange("services", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="rating">Rating</Label>
            <Input
              id="rating"
              type="number"
              step="0.1"
              min="0"
              max="5"
              placeholder="4.5"
              onChange={(e) => handleChange("rating", e.target.value)}
            />
          </div>
        </>
      )
    } else if (catalogName.includes("Activos")) {
      return (
        <>
          <div className="space-y-2">
            <Label htmlFor="id">ID *</Label>
            <Input id="id" placeholder="VH001" onChange={(e) => handleChange("id", e.target.value)} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">{t("form.type", locale)} *</Label>
            <Input
              id="type"
              placeholder={locale === "es" ? "Vehículo / GPS / Herramienta" : "Vehicle / GPS / Tool"}
              onChange={(e) => handleChange("type", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="model">{t("form.model", locale)} *</Label>
            <Input
              id="model"
              placeholder="Ford F-150"
              onChange={(e) => handleChange("model", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="year">{t("form.year", locale)} *</Label>
            <Input
              id="year"
              type="number"
              placeholder="2024"
              onChange={(e) => handleChange("year", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="location">{t("form.location", locale)} *</Label>
            <Input
              id="location"
              placeholder="CDMX"
              onChange={(e) => handleChange("location", e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">{t("form.status", locale)} *</Label>
            <Input
              id="status"
              placeholder={locale === "es" ? "Activo / Inactivo" : "Active / Inactive"}
              onChange={(e) => handleChange("status", e.target.value)}
              required
            />
          </div>
        </>
      )
    }

    // Campos genéricos para otros catálogos
    return (
      <>
        <div className="space-y-2">
          <Label htmlFor="name">{t("form.name", locale)} *</Label>
          <Input
            id="name"
            placeholder={locale === "es" ? "Nombre del registro" : "Record name"}
            onChange={(e) => handleChange("name", e.target.value)}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">{t("form.description", locale)}</Label>
          <Input
            id="description"
            placeholder={locale === "es" ? "Descripción opcional" : "Optional description"}
            onChange={(e) => handleChange("description", e.target.value)}
          />
        </div>
      </>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[95vh] overflow-y-auto">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h3 className="text-base sm:text-lg font-semibold text-[#222]">
            {locale === "es" ? "Agregar Registro" : "Add Record"} - {catalogName}
          </h3>
          <Button onClick={onClose} variant="ghost" size="sm" className="text-[#555] flex-shrink-0">
            <X className="w-5 h-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{renderFormFields()}</div>

          <div className="flex justify-end gap-3 pt-4 mt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="text-xs sm:text-sm text-[#555] bg-transparent"
            >
              {t("action.cancel", locale)}
            </Button>
            <Button type="submit" className="text-xs sm:text-sm bg-[#D60000] hover:bg-[#A31212] text-white">
              {locale === "es" ? "Guardar Registro" : "Save Record"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
