"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { Demand } from "@/types"

interface DemandSectionProps {
  demand: Demand | null
  onDemandChange: (demand: Demand) => void
}

export function DemandSection({ demand, onDemandChange }: DemandSectionProps) {
  const updateDemand = (field: keyof Demand, value: string | number) => {
    onDemandChange({
      ...demand,
      [field]: value,
    } as Demand)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Demande prévue</CardTitle>
        <CardDescription>Indiquez le volume de travail attendu et les caractéristiques de la demande</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="volume">Volume de demande</Label>
            <Input
              id="volume"
              type="number"
              placeholder="Ex: 500"
              value={demand?.volume || ""}
              onChange={(e) => updateDemand("volume", Number.parseInt(e.target.value) || 0)}
            />
            <p className="text-xs text-muted-foreground">Nombre d'appels, tâches ou unités à traiter</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="unit">Unité de mesure</Label>
            <Select value={demand?.unit || "appels"} onValueChange={(value) => updateDemand("unit", value)}>
              <SelectTrigger id="unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="appels">Appels</SelectItem>
                <SelectItem value="tâches">Tâches</SelectItem>
                <SelectItem value="commandes">Commandes</SelectItem>
                <SelectItem value="tickets">Tickets</SelectItem>
                <SelectItem value="heures">Heures de travail</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="avgDuration">Durée moyenne (minutes)</Label>
            <Input
              id="avgDuration"
              type="number"
              placeholder="Ex: 15"
              value={demand?.averageDuration || ""}
              onChange={(e) => updateDemand("averageDuration", Number.parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="priority">Niveau de priorité</Label>
            <Select value={demand?.priority || "normale"} onValueChange={(value) => updateDemand("priority", value)}>
              <SelectTrigger id="priority">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="basse">Basse</SelectItem>
                <SelectItem value="normale">Normale</SelectItem>
                <SelectItem value="haute">Haute</SelectItem>
                <SelectItem value="urgente">Urgente</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="description">Description de la charge de travail</Label>
            <Textarea
              id="description"
              placeholder="Décrivez les caractéristiques de la demande, les pics attendus, les contraintes spécifiques..."
              rows={4}
              value={demand?.description || ""}
              onChange={(e) => updateDemand("description", e.target.value)}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
