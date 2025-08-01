import { useState } from 'react'

export function useDateNavigation(initialDate = new Date()) {
  const [selectedDate, setSelectedDate] = useState(initialDate)

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate)
    newDate.setDate(selectedDate.getDate() + (direction === 'next' ? 1 : -1))
    setSelectedDate(newDate)
  }

  const formatDate = (date: Date) => {
    return `${date.getMonth() + 1}/${date.getDate()}`
  }

  const formatFullDate = (date: Date) => {
    const today = new Date()
    const isToday = date.toDateString() === today.toDateString()

    const month = date.getMonth() + 1
    const day = date.getDate()
    const weekDays = ['日', '月', '火', '水', '木', '金', '土']
    const weekDay = weekDays[date.getDay()]

    return isToday
      ? `今日 ${month}月${day}日(${weekDay})`
      : `${month}月${day}日(${weekDay})`
  }

  return {
    selectedDate,
    setSelectedDate,
    navigateDate,
    formatDate,
    formatFullDate,
  }
}
