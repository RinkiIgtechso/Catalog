"use client"

import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/hooks/use-locale"
import { t } from "@/lib/i18n"

interface CatalogDependenciesModalProps {
  isOpen: boolean
  onClose: () => void
  catalog: {
    name: string
  } | null
}

export function CatalogDependenciesModal({ isOpen, onClose, catalog }: CatalogDependenciesModalProps) {
  const { locale } = useLocale()

  if (!isOpen || !catalog) return null

  const dependencies = [
    {
      name: locale === "es" ? "Catálogo de Proveedores" : "Providers Catalog",
      type: locale === "es" ? "Referencia" : "Reference",
      status: locale === "es" ? "Sincronizado" : "Synchronized",
    },
    {
      name: locale === "es" ? "Catálogo de Ubicaciones" : "Locations Catalog",
      type: locale === "es" ? "Referencia" : "Reference",
      status: locale === "es" ? "Sincronizado" : "Synchronized",
    },
    {
      name: locale === "es" ? "Catálogo de Centros de Costo" : "Cost Centers Catalog",
      type: locale === "es" ? "Opcional" : "Optional",
      status: t("status.pending", locale),
    },
  ]

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl">
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-200">
          <h2 className="text-lg sm:text-xl font-semibold text-[#222]">
            {locale === "es" ? "Dependencias" : "Dependencies"}: {catalog.name}
          </h2>
          <button onClick={onClose} className="text-[#888] hover:text-[#222]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <p className="text-xs sm:text-sm text-[#555] mb-4">
            {locale === "es"
              ? "Este catálogo tiene las siguientes dependencias con otros catálogos del sistema."
              : "This catalog has the following dependencies with other system catalogs."}
          </p>

          <div className="space-y-3">
            {dependencies.map((dep, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 p-3 sm:p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm sm:text-base text-[#222] truncate">{dep.name}</h3>
                  <p className="text-xs sm:text-sm text-[#888]">
                    {locale === "es" ? "Tipo" : "Type"}: {dep.type}
                  </p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium whitespace-nowrap self-start sm:self-center ${
                    dep.status === "Sincronizado" || dep.status === "Synchronized"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {dep.status}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <Button onClick={onClose} className="w-full text-xs sm:text-sm bg-[#D60000] hover:bg-[#A31212] text-white">
              {t("detail.close", locale)}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
