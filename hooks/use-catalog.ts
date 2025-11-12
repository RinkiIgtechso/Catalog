"use client"

// Hook personalizado para gestión de catálogos

import { useState, useCallback } from "react"
import type { Catalog, CatalogFilters } from "@/types/catalog.types"

export function useCatalog(initialCatalogs: Catalog[]) {
  const [catalogs, setCatalogs] = useState<Catalog[]>(initialCatalogs)
  const [filteredCatalogs, setFilteredCatalogs] = useState<Catalog[]>(initialCatalogs)

  const applyFilters = useCallback(
    (filters: CatalogFilters) => {
      let filtered = catalogs

      if (filters.type) {
        filtered = filtered.filter((cat) => cat.type === filters.type)
      }

      if (filters.status) {
        filtered = filtered.filter((cat) => cat.status === filters.status)
      }

      if (filters.responsible) {
        filtered = filtered.filter((cat) => cat.responsible.toLowerCase().includes(filters.responsible.toLowerCase()))
      }

      if (filters.dateFrom) {
        filtered = filtered.filter((cat) => new Date(cat.lastUpdate) >= new Date(filters.dateFrom))
      }

      if (filters.dateTo) {
        filtered = filtered.filter((cat) => new Date(cat.lastUpdate) <= new Date(filters.dateTo))
      }

      setFilteredCatalogs(filtered)
    },
    [catalogs],
  )

  const resetFilters = useCallback(() => {
    setFilteredCatalogs(catalogs)
  }, [catalogs])

  const addCatalog = useCallback(
    (catalog: Catalog) => {
      const newCatalogs = [...catalogs, catalog]
      setCatalogs(newCatalogs)
      setFilteredCatalogs(newCatalogs)
    },
    [catalogs],
  )

  const updateCatalog = useCallback(
    (id: string, updates: Partial<Catalog>) => {
      const newCatalogs = catalogs.map((cat) => (cat.id === id ? { ...cat, ...updates } : cat))
      setCatalogs(newCatalogs)
      setFilteredCatalogs(newCatalogs)
    },
    [catalogs],
  )

  const deleteCatalog = useCallback(
    (id: string) => {
      const newCatalogs = catalogs.filter((cat) => cat.id !== id)
      setCatalogs(newCatalogs)
      setFilteredCatalogs(newCatalogs)
    },
    [catalogs],
  )

  return {
    catalogs: filteredCatalogs,
    applyFilters,
    resetFilters,
    addCatalog,
    updateCatalog,
    deleteCatalog,
  }
}
