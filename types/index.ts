export interface Resource {
  id: string
  name: string
  type: "humaine" | "matérielle"
  availability: string
  skills: string
  hourlyCost: number
}

export interface Demand {
  volume: number
  unit: string
  averageDuration: number
  priority: string
  description: string
}

export interface PlanningPeriod {
  type: "jour" | "semaine" | "mois" | "personnalisée"
  startDate: string
  endDate?: string
  workingHours: string
}

export interface ScheduleItem {
  resourceName: string
  day: string
  timeSlot: string
  assignedTasks: number
  workload: number
}

export interface PlanningResult {
  schedule: ScheduleItem[]
  utilizationRate: number
  totalCost: number
  efficiency: number
}
