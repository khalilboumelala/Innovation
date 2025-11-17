import { format, parseISO, addDays, startOfWeek, endOfWeek } from 'date-fns'

export const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
  if (!date) return ''
  const dateObj = typeof date === 'string' ? parseISO(date) : date
  return format(dateObj, formatStr)
}

export const getWeekDates = (date = new Date()) => {
  const start = startOfWeek(date, { weekStartsOn: 1 })
  const end = endOfWeek(date, { weekStartsOn: 1 })
  
  const dates = []
  let current = start
  while (current <= end) {
    dates.push(new Date(current))
    current = addDays(current, 1)
  }
  return dates
}

export const getDayName = (date) => {
  return format(date, 'EEEE')
}

