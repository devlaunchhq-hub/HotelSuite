"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  ChevronLeft, 
  ChevronRight, 
  Calendar as CalendarIcon, 
  Clock, 
  Users,
  Plus,
  Edit,
  Trash2,
  AlertTriangle
} from "lucide-react"
import { Shift, Department, Employee } from "@/types"

interface EnhancedCalendarProps {
  shifts: Shift[]
  departments: Department[]
  employees: Employee[]
  selectedDate: Date
  onDateSelect: (date: Date) => void
  onEditShift: (shift: Shift) => void
  onDeleteShift: (shiftId: string) => void
  onAddShift: (date: Date) => void
}

export default function EnhancedCalendar({
  shifts,
  departments,
  employees,
  selectedDate,
  onDateSelect,
  onEditShift,
  onDeleteShift,
  onAddShift
}: EnhancedCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const firstDay = new Date(year, month, 1)
    const lastDay = new Date(year, month + 1, 0)
    const daysInMonth = lastDay.getDate()
    const startingDayOfWeek = firstDay.getDay()
    
    const days = []
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null)
    }
    
    // Add days of the month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(new Date(year, month, i))
    }
    
    return days
  }

  const getShiftsForDate = (date: Date) => {
    return shifts.filter(shift => {
      const shiftDate = new Date(shift.date)
      return shiftDate.toDateString() === date.toDateString()
    })
  }

  const getDepartmentColor = (departmentId: string) => {
    const dept = departments.find(d => d.id === departmentId)
    return dept?.color || '#3B82F6'
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'SCHEDULED': return 'default'
      case 'IN_PROGRESS': return 'default'
      case 'COMPLETED': return 'secondary'
      case 'CANCELLED': return 'destructive'
      case 'NO_SHOW': return 'destructive'
      default: return 'secondary'
    }
  }

  const navigateMonth = (direction: 'prev' | 'next') => {
    const newMonth = new Date(currentMonth)
    newMonth.setMonth(currentMonth.getMonth() + (direction === 'next' ? 1 : -1))
    setCurrentMonth(newMonth)
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString()
  }

  const days = getDaysInMonth(currentMonth)
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

  return (
    <div className="space-y-4">
      {/* Calendar Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Calendar View</CardTitle>
              <CardDescription>
                Monthly schedule overview
              </CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => navigateMonth('prev')}>
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="font-medium min-w-[150px] text-center">{monthName}</span>
              <Button variant="outline" size="sm" onClick={() => navigateMonth('next')}>
                <ChevronRight className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={() => setCurrentMonth(new Date())}>
                Today
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-7 gap-1">
            {/* Week day headers */}
            {weekDays.map(day => (
              <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
                {day}
              </div>
            ))}
            
            {/* Calendar days */}
            {days.map((date, index) => {
              if (!date) {
                return <div key={index} className="p-2" />
              }
              
              const dayShifts = getShiftsForDate(date)
              const hasShifts = dayShifts.length > 0
              const today = isToday(date)
              const selected = isSelected(date)
              
              return (
                <div
                  key={index}
                  className={`
                    min-h-[80px] p-1 border rounded-lg cursor-pointer transition-colors
                    ${today ? 'bg-blue-50 border-blue-200' : ''}
                    ${selected ? 'bg-blue-100 border-blue-300' : 'border-gray-200 hover:bg-gray-50'}
                  `}
                  onClick={() => onDateSelect(date)}
                >
                  <div className="flex flex-col h-full">
                    <div className={`
                      text-sm font-medium p-1 rounded text-center
                      ${today ? 'bg-blue-500 text-white' : ''}
                      ${selected && !today ? 'bg-blue-600 text-white' : ''}
                    `}>
                      {date.getDate()}
                    </div>
                    
                    <div className="flex-1 overflow-hidden">
                      {hasShifts && (
                        <div className="space-y-1">
                          {dayShifts.slice(0, 3).map(shift => (
                            <div
                              key={shift.id}
                              className="text-xs p-1 rounded truncate"
                              style={{ 
                                backgroundColor: getDepartmentColor(shift.departmentId) + '20',
                                borderLeft: `3px solid ${getDepartmentColor(shift.departmentId)}`
                              }}
                              onClick={(e) => {
                                e.stopPropagation()
                                onEditShift(shift)
                              }}
                            >
                              <div className="font-medium truncate">
                                {shift.startTime} - {shift.endTime}
                              </div>
                              {shift.employee && (
                                <div className="text-xs opacity-75 truncate">
                                  {shift.employee.firstName}
                                </div>
                              )}
                            </div>
                          ))}
                          {dayShifts.length > 3 && (
                            <div className="text-xs text-center text-muted-foreground">
                              +{dayShifts.length - 3} more
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                    
                    {hasShifts && (
                      <div className="flex justify-center mt-1">
                        <Badge variant="secondary" className="text-xs">
                          {dayShifts.length}
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Selected Day Details */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>
                Shifts for {selectedDate.toLocaleDateString()}
              </CardTitle>
              <CardDescription>
                {getShiftsForDate(selectedDate).length} shifts scheduled
              </CardDescription>
            </div>
            <Button onClick={() => onAddShift(selectedDate)}>
              <Plus className="mr-2 h-4 w-4" />
              Add Shift
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {getShiftsForDate(selectedDate).length === 0 ? (
            <div className="flex items-center justify-center h-32 text-muted-foreground">
              <CalendarIcon className="h-8 w-8 mr-2" />
              <p>No shifts scheduled for this date</p>
            </div>
          ) : (
            <div className="space-y-3">
              {getShiftsForDate(selectedDate).map((shift) => (
                <div key={shift.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <div 
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: getDepartmentColor(shift.departmentId) }}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-lg">
                          {shift.startTime} - {shift.endTime}
                        </span>
                        <Badge variant={getStatusColor(shift.status)}>
                          {shift.status}
                        </Badge>
                        <Badge variant="outline">
                          {shift.shiftNumber}
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Department: {shift.department?.name}
                      </div>
                      {shift.employee && (
                        <div className="flex items-center gap-2 mt-1">
                          <Avatar className="h-6 w-6">
                            <AvatarFallback>
                              {shift.employee.firstName[0]}{shift.employee.lastName[0]}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm">
                            {shift.employee.firstName} {shift.employee.lastName} 
                            <span className="text-muted-foreground ml-1">
                              (ID: {shift.employee.employeeId})
                            </span>
                          </span>
                        </div>
                      )}
                      {shift.breakTime > 0 && (
                        <div className="text-sm text-muted-foreground">
                          Break: {shift.breakTime} minutes
                        </div>
                      )}
                      {shift.overtime > 0 && (
                        <div className="text-sm text-orange-600">
                          Overtime: {shift.overtime} minutes
                        </div>
                      )}
                      {shift.notes && (
                        <div className="text-sm text-muted-foreground mt-1">
                          Notes: {shift.notes}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEditShift(shift)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onDeleteShift(shift.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Department Legend */}
      <Card>
        <CardHeader>
          <CardTitle>Department Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            {departments.map(dept => (
              <div key={dept.id} className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: dept.color }}
                />
                <span className="text-sm">{dept.name}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}