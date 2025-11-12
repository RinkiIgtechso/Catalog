"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

interface CatalogEditModalProps {
  isOpen: boolean
  onClose: () => void
  catalog: {
    name: string
    description: string
    status: string
    items: number
  } | null
}

export function CatalogEditModal({ isOpen, onClose, catalog }: CatalogEditModalProps) {
  const { locale } = useLocale()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    status: "active",
  })

  useEffect(() => {
    if (catalog) {
      setFormData({
        name: catalog.name,
        description: catalog.description,
        status: catalog.status,
      })
    }
  }, [catalog])

  if (!isOpen || !catalog) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Guardando cambios del catálogo:", formData)
    alert(
      locale === "es"
        ? `Catálogo "${formData.name}" actualizado correctamente`
        : `Catalog "${formData.name}" updated successfully`,
    )
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-semibold text-[#222]">
            {locale === "es" ? "Editar Catálogo" : "Edit Catalog"}
          </h2>
          <button onClick={onClose} className="text-[#888] hover:text-[#222]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div>
            <Label htmlFor="edit-name">{t("form.name", locale)}</Label>
            <Input
              id="edit-name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="mt-1.5"
            />
          </div>

          <div>
            <Label htmlFor="edit-description">{t("form.description", locale)}</Label>
            <Input
              id="edit-description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              required
              className="mt-1.5"
            />
          </div>

          <div>
            <Label htmlFor="edit-status">{t("form.status", locale)}</Label>
            <select
              id="edit-status"
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="mt-1.5 w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D60000]"
            >
              <option value="active">{t("status.active", locale)}</option>
              <option value="pending">{t("status.pending", locale)}</option>
              <option value="inactive">{t("status.inactive", locale)}</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              onClick={onClose}
              variant="outline"
              className="flex-1 text-xs sm:text-sm bg-transparent"
            >
              {t("action.cancel", locale)}
            </Button>
            <Button type="submit" className="flex-1 text-xs sm:text-sm bg-[#D60000] hover:bg-[#A31212] text-white">
              {locale === "es" ? "Guardar Cambios" : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
