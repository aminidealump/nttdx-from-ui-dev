import type { TimeOfDay } from '../types/stress-check'

export function getCurrentTimeOfDay(): TimeOfDay {
  const currentHour = new Date().getHours()
  // 6時〜18時を昼、それ以外を夜とする
  return currentHour >= 6 && currentHour < 18 ? 'day' : 'night'
}

export function getTimeOfDayLabel(timeOfDay: TimeOfDay): string {
  return timeOfDay === 'day' ? '午前の記録' : '午後の記録'
}

export function getTimeOfDayIcon(timeOfDay: TimeOfDay): string {
  return timeOfDay === 'day' ? '☀️' : '🌙'
}

export function getTimeOfDayStyles(timeOfDay: TimeOfDay) {
  return {
    bgColor: timeOfDay === 'day' ? 'bg-amber-50' : 'bg-slate-100',
    borderColor: timeOfDay === 'day' ? 'border-amber-200' : 'border-slate-300',
    textColor: timeOfDay === 'day' ? 'text-amber-900' : 'text-slate-900',
    iconBg: timeOfDay === 'day' ? 'bg-amber-100' : 'bg-slate-200',
  }
}
