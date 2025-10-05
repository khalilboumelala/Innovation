"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { ResourcesSection } from "@/components/resources-section"
import { DemandSection } from "@/components/demand-section"
import { PlanningSection } from "@/components/planning-section"
import { ResultsSection } from "@/components/results-section"
import { Button } from "@/components/ui/button"
import { Loader2 } from "lucide-react"
import { generateMockPlanning } from "@/lib/mock-api"
import type { Resource, Demand, PlanningPeriod, PlanningResult } from "@/types"

export default function PlanifiaApp() {
  const [resources, setResources] = useState<Resource[]>([])
  const [demand, setDemand] = useState<Demand | null>(null)
  const [period, setPeriod] = useState<PlanningPeriod | null>(null)
  const [planningResult, setPlanningResult] = useState<PlanningResult | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [activeSection, setActiveSection] = useState<"resources" | "demand" | "planning" | "results">("resources")

  const handleGeneratePlanning = async () => {
    if (resources.length === 0 || !demand || !period) {
      alert("Veuillez remplir toutes les sections avant de générer le planning.")
      return
    }

    setIsGenerating(true)

    // Simulation d'appel API
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const result = generateMockPlanning(resources, demand, period)
    setPlanningResult(result)
    setIsGenerating(false)
    setActiveSection("results")
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar activeSection={activeSection} onSectionChange={setActiveSection} />

      <main className="flex-1 overflow-auto">
        <div className="container mx-auto p-6 lg:p-8 max-w-7xl">
          <header className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">
              Outil de planification intelligente – Planifia
            </h1>
            <p className="text-lg text-muted-foreground text-pretty">
              Optimisez vos ressources humaines et matérielles grâce à l'intelligence artificielle
            </p>
          </header>

          <div className="space-y-6">
            {activeSection === "resources" && (
              <ResourcesSection resources={resources} onResourcesChange={setResources} />
            )}

            {activeSection === "demand" && <DemandSection demand={demand} onDemandChange={setDemand} />}

            {activeSection === "planning" && <PlanningSection period={period} onPeriodChange={setPeriod} />}

            {activeSection === "results" && planningResult && <ResultsSection result={planningResult} />}
          </div>

          <div className="mt-8 flex justify-center">
            <Button
              size="lg"
              onClick={handleGeneratePlanning}
              disabled={isGenerating || resources.length === 0 || !demand || !period}
              className="min-w-[240px]"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Génération en cours...
                </>
              ) : (
                "Générer le planning"
              )}
            </Button>
          </div>
        </div>
      </main>
    </div>
  )
}
