"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { StatCards } from "@/components/stat-cards"
import { CatalogFilters, type FilterState } from "@/components/catalog-filters"
import { CatalogList } from "@/components/catalog-list"
import { AlertsSidebar } from "@/components/alerts-sidebar"

export function CatalogsDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeFilters, setActiveFilters] = useState<FilterState>({
    tipo: "",
    estado: "",
    responsable: "",
    fecha: "",
  })

  const handleApplyFilters = (filters: FilterState) => {
    setActiveFilters(filters)
  }

  return (
    <div className="flex min-h-screen bg-[#F8F8F8]">
      <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-[1600px] mx-auto space-y-6">
            <StatCards />
            <CatalogFilters onApplyFilters={handleApplyFilters} />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <CatalogList filters={activeFilters} />
              </div>
              <div className="xl:col-span-1">
                <AlertsSidebar />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
