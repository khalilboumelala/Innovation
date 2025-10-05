"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileJson, FileSpreadsheet, FileText } from "lucide-react"
import type { PlanningResult } from "@/types"

interface ResultsSectionProps {
  result: PlanningResult
}

export function ResultsSection({ result }: ResultsSectionProps) {
  const exportData = (format: "json" | "csv" | "pdf") => {
    alert(`Export en format ${format.toUpperCase()} - Fonctionnalité à implémenter`)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Planning optimisé généré</CardTitle>
          <CardDescription>Résultat de l'optimisation par intelligence artificielle</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
              <p className="text-sm text-muted-foreground mb-1">Taux d'utilisation</p>
              <p className="text-2xl font-bold text-primary">{result.utilizationRate}%</p>
            </div>
            <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
              <p className="text-sm text-muted-foreground mb-1">Coût total estimé</p>
              <p className="text-2xl font-bold text-accent">{result.totalCost}€</p>
            </div>
            <div className="p-4 bg-chart-3/10 rounded-lg border border-chart-3/20">
              <p className="text-sm text-muted-foreground mb-1">Efficacité</p>
              <p className="text-2xl font-bold text-chart-3">{result.efficiency}%</p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left p-3 font-semibold text-foreground">Ressource</th>
                  <th className="text-left p-3 font-semibold text-foreground">Jour</th>
                  <th className="text-left p-3 font-semibold text-foreground">Horaires</th>
                  <th className="text-left p-3 font-semibold text-foreground">Tâches assignées</th>
                  <th className="text-left p-3 font-semibold text-foreground">Charge</th>
                </tr>
              </thead>
              <tbody>
                {result.schedule.map((item, index) => (
                  <tr key={index} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="p-3 font-medium text-foreground">{item.resourceName}</td>
                    <td className="p-3 text-muted-foreground">{item.day}</td>
                    <td className="p-3 text-muted-foreground">{item.timeSlot}</td>
                    <td className="p-3 text-muted-foreground">{item.assignedTasks}</td>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-muted rounded-full h-2 overflow-hidden">
                          <div className="bg-primary h-full rounded-full" style={{ width: `${item.workload}%` }} />
                        </div>
                        <span className="text-sm text-muted-foreground w-12">{item.workload}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Exporter le planning</CardTitle>
          <CardDescription>Téléchargez le planning dans le format de votre choix</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button onClick={() => exportData("json")} variant="outline">
              <FileJson className="mr-2 h-4 w-4" />
              Exporter en JSON
            </Button>
            <Button onClick={() => exportData("csv")} variant="outline">
              <FileSpreadsheet className="mr-2 h-4 w-4" />
              Exporter en CSV
            </Button>
            <Button onClick={() => exportData("pdf")} variant="outline">
              <FileText className="mr-2 h-4 w-4" />
              Exporter en PDF
            </Button>
            <Button variant="default">
              <Download className="mr-2 h-4 w-4" />
              Enregistrer le planning
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
