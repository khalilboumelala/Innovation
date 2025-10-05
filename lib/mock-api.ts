import type { Resource, Demand, PlanningPeriod, PlanningResult, ScheduleItem } from "@/types"

export function generateMockPlanning(resources: Resource[], demand: Demand, period: PlanningPeriod): PlanningResult {
  const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi"]
  const timeSlots = ["09:00-12:00", "12:00-15:00", "15:00-18:00"]

  const schedule: ScheduleItem[] = []

  // Génération d'un planning simulé
  resources.forEach((resource) => {
    days.forEach((day) => {
      timeSlots.forEach((timeSlot) => {
        schedule.push({
          resourceName: resource.name,
          day,
          timeSlot,
          assignedTasks: Math.floor(Math.random() * 20) + 5,
          workload: Math.floor(Math.random() * 40) + 60, // 60-100%
        })
      })
    })
  })

  // Calcul des métriques simulées
  const totalWorkload = schedule.reduce((sum, item) => sum + item.workload, 0)
  const utilizationRate = Math.round(totalWorkload / schedule.length)

  const totalHours = schedule.length * 3 // 3 heures par slot
  const avgCost = resources.reduce((sum, r) => sum + r.hourlyCost, 0) / resources.length
  const totalCost = Math.round(totalHours * avgCost)

  const efficiency = Math.min(95, Math.round(utilizationRate * 0.9 + Math.random() * 10))

  return {
    schedule,
    utilizationRate,
    totalCost,
    efficiency,
  }
}
