"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { PlanningPeriod } from "@/types"

interface PlanningSectionProps {
  period: PlanningPeriod | null
  onPeriodChange: (period: PlanningPeriod) => void
}

export function PlanningSection({ period, onPeriodChange }: PlanningSectionProps) {
  const updatePeriod = (field: keyof PlanningPeriod, value: string) => {
    onPeriodChange({
      ...period,
      [field]: value,
    } as PlanningPeriod)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Période de planification</CardTitle>
        <CardDescription>Définissez l'horizon temporel pour lequel vous souhaitez générer le planning</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="periodType">Type de période</Label>
            <Select value={period?.type || "semaine"} onValueChange={(value) => updatePeriod("type", value)}>
              <SelectTrigger id="periodType">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="jour">Journée</SelectItem>
                <SelectItem value="semaine">Semaine</SelectItem>
                <SelectItem value="mois">Mois</SelectItem>
                <SelectItem value="personnalisée">Période personnalisée</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="startDate">Date de début</Label>
            <Input
              id="startDate"
              type="date"
              value={period?.startDate || ""}
              onChange={(e) => updatePeriod("startDate", e.target.value)}
            />
          </div>

          {period?.type === "personnalisée" && (
            <div className="space-y-2">
              <Label htmlFor="endDate">Date de fin</Label>
              <Input
                id="endDate"
                type="date"
                value={period?.endDate || ""}
                onChange={(e) => updatePeriod("endDate", e.target.value)}
              />
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="workingHours">Heures de travail</Label>
            <Input
              id="workingHours"
              placeholder="Ex: 09:00-18:00"
              value={period?.workingHours || ""}
              onChange={(e) => updatePeriod("workingHours", e.target.value)}
            />
          </div>
        </div>

        <div className="mt-6 p-4 bg-muted rounded-lg">
          <h4 className="font-semibold text-sm text-foreground mb-2">Résumé de la période</h4>
          <p className="text-sm text-muted-foreground">
            {period?.type === "semaine" && "Planning sur une semaine complète"}
            {period?.type === "mois" && "Planning sur un mois complet"}
            {period?.type === "jour" && "Planning sur une journée"}
            {period?.type === "personnalisée" && "Planning sur une période personnalisée"}
            {period?.startDate && ` à partir du ${new Date(period.startDate).toLocaleDateString("fr-FR")}`}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
