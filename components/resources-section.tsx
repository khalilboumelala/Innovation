"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Trash2, Upload } from "lucide-react"
import type { Resource } from "@/types"

interface ResourcesSectionProps {
  resources: Resource[]
  onResourcesChange: (resources: Resource[]) => void
}

export function ResourcesSection({ resources, onResourcesChange }: ResourcesSectionProps) {
  const [newResource, setNewResource] = useState<Partial<Resource>>({
    name: "",
    type: "humaine",
    availability: "",
    skills: "",
    hourlyCost: 0,
  })

  const addResource = () => {
    if (!newResource.name || !newResource.availability) {
      alert("Veuillez remplir au moins le nom et la disponibilité")
      return
    }

    const resource: Resource = {
      id: Date.now().toString(),
      name: newResource.name,
      type: newResource.type as "humaine" | "matérielle",
      availability: newResource.availability,
      skills: newResource.skills || "",
      hourlyCost: newResource.hourlyCost || 0,
    }

    onResourcesChange([...resources, resource])
    setNewResource({ name: "", type: "humaine", availability: "", skills: "", hourlyCost: 0 })
  }

  const removeResource = (id: string) => {
    onResourcesChange(resources.filter((r) => r.id !== id))
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Ajouter une ressource</CardTitle>
          <CardDescription>
            Définissez les ressources humaines ou matérielles disponibles pour la planification
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name">Nom de la ressource</Label>
              <Input
                id="name"
                placeholder="Ex: Jean Dupont"
                value={newResource.name}
                onChange={(e) => setNewResource({ ...newResource, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Type</Label>
              <Select
                value={newResource.type}
                onValueChange={(value) => setNewResource({ ...newResource, type: value as "humaine" | "matérielle" })}
              >
                <SelectTrigger id="type">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="humaine">Ressource humaine</SelectItem>
                  <SelectItem value="matérielle">Ressource matérielle</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="availability">Disponibilité horaire</Label>
              <Input
                id="availability"
                placeholder="Ex: Lun-Ven 9h-17h"
                value={newResource.availability}
                onChange={(e) => setNewResource({ ...newResource, availability: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="skills">Compétences</Label>
              <Input
                id="skills"
                placeholder="Ex: Support client, Technique"
                value={newResource.skills}
                onChange={(e) => setNewResource({ ...newResource, skills: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cost">Coût horaire (€)</Label>
              <Input
                id="cost"
                type="number"
                placeholder="25"
                value={newResource.hourlyCost}
                onChange={(e) => setNewResource({ ...newResource, hourlyCost: Number.parseFloat(e.target.value) || 0 })}
              />
            </div>
          </div>

          <div className="flex gap-3 mt-6">
            <Button onClick={addResource} className="flex-1">
              <Plus className="mr-2 h-4 w-4" />
              Ajouter une ressource
            </Button>
            <Button variant="outline">
              <Upload className="mr-2 h-4 w-4" />
              Importer des données
            </Button>
          </div>
        </CardContent>
      </Card>

      {resources.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Ressources ajoutées ({resources.length})</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {resources.map((resource) => (
                <div key={resource.id} className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{resource.name}</h4>
                    <p className="text-sm text-muted-foreground">
                      {resource.type === "humaine" ? "Humaine" : "Matérielle"} • {resource.availability}
                      {resource.skills && ` • ${resource.skills}`}
                      {resource.hourlyCost > 0 && ` • ${resource.hourlyCost}€/h`}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => removeResource(resource.id)}>
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
