"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { 
  Clock, 
  Play, 
  Pause, 
  Square, 
  Coffee, 
  LogOut,
  LogIn,
  Users,
  Calendar,
  TrendingUp,
  AlertCircle,
  CheckCircle
} from "lucide-react"
import { Employee, Shift } from "@/types"

interface TimeClockEntry {
  id: string
  shiftId: string
  employeeId: string
  clockIn?: Date
  clockOut?: Date
  type: 'CLOCK_IN' | 'CLOCK_OUT' | 'BREAK_START' | 'BREAK_END'
  notes?: string
  createdAt: Date
  employee: Employee
  shift: Shift
}

export default function TimeClockManagement() {
  const [timeEntries, setTimeEntries] = useState<TimeClockEntry[]>([])
  const [activeShifts, setActiveShifts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedEmployee, setSelectedEmployee] = useState("")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])

  useEffect(() => {
    fetchTimeEntries()
    fetchActiveShifts()
  }, [selectedEmployee, selectedDate])

  const fetchTimeEntries = async () => {
    try {
      setLoading(true)
      // Simulate API call - in real app, this would fetch from your time clock API
      setTimeout(() => {
        setTimeEntries([
          {
            id: "1",
            shiftId: "shift1",
            employeeId: "emp1",
            clockIn: new Date("2024-01-15T08:00:00"),
            clockOut: new Date("2024-01-15T16:30:00"),
            type: "CLOCK_OUT",
            createdAt: new Date("2024-01-15T16:30:00"),
            employee: {
              id: "emp1",
              firstName: "Sarah",
              lastName: "Johnson",
              email: "sarah.j@hotel.com",
              departmentId: "dept1",
              positionId: "pos1",
              hireDate: new Date("2023-01-15"),
              status: "ACTIVE",
              hourlyRate: 25,
              maxHours: 40,
              createdAt: new Date("2023-01-15"),
              updatedAt: new Date("2024-01-15")
            },
            shift: {
              id: "shift1",
              shiftNumber: "SHF0001",
              departmentId: "dept1",
              employeeId: "emp1",
              date: new Date("2024-01-15"),
              startTime: "08:00",
              endTime: "16:00",
              status: "COMPLETED",
              breakTime: 30,
              overtime: 30,
              notes: "",
              createdAt: new Date("2024-01-15"),
              updatedAt: new Date("2024-01-15")
            }
          },
          {
            id: "2",
            shiftId: "shift2",
            employeeId: "emp2",
            clockIn: new Date("2024-01-15T09:00:00"),
            clockOut: undefined,
            type: "CLOCK_IN",
            createdAt: new Date("2024-01-15T09:00:00"),
            employee: {
              id: "emp2",
              firstName: "Mike",
              lastName: "Chen",
              email: "mike.c@hotel.com",
              departmentId: "dept2",
              positionId: "pos2",
              hireDate: new Date("2023-03-20"),
              status: "ACTIVE",
              hourlyRate: 22,
              maxHours: 40,
              createdAt: new Date("2023-03-20"),
              updatedAt: new Date("2024-01-15")
            },
            shift: {
              id: "shift2",
              shiftNumber: "SHF0002",
              departmentId: "dept2",
              employeeId: "emp2",
              date: new Date("2024-01-15"),
              startTime: "09:00",
              endTime: "17:00",
              status: "IN_PROGRESS",
              breakTime: 30,
              overtime: 0,
              notes: "",
              createdAt: new Date("2024-01-15"),
              updatedAt: new Date("2024-01-15")
            }
          }
        ])
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Error fetching time entries:', error)
      setLoading(false)
    }
  }

  const fetchActiveShifts = async () => {
    // Simulate fetching active shifts
    setActiveShifts([
      {
        id: "shift2",
        employee: { firstName: "Mike", lastName: "Chen" },
        department: { name: "Housekeeping", color: "#10B981" },
        startTime: "09:00",
        endTime: "17:00",
        clockIn: "09:00:00",
        status: "CLOCKED_IN"
      },
      {
        id: "shift3",
        employee: { firstName: "Emily", lastName: "Davis" },
        department: { name: "Restaurant", color: "#F59E0B" },
        startTime: "16:00",
        endTime: "24:00",
        clockIn: "16:00:00",
        status: "ON_BREAK"
      }
    ])
  }

  const handleClockAction = async (employeeId: string, action: string) => {
    // Simulate clock action
    alert(`Clock ${action} action for employee ${employeeId}`)
    await fetchTimeEntries()
    await fetchActiveShifts()
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'CLOCK_IN': return <LogIn className="h-4 w-4" />
      case 'CLOCK_OUT': return <LogOut className="h-4 w-4" />
      case 'BREAK_START': return <Coffee className="h-4 w-4" />
      case 'BREAK_END': return <Coffee className="h-4 w-4" />
      default: return <Clock className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'CLOCK_IN': return 'default'
      case 'CLOCK_OUT': return 'secondary'
      case 'BREAK_START': return 'outline'
      case 'BREAK_END': return 'outline'
      default: return 'secondary'
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'CLOCKED_IN': return 'default'
      case 'ON_BREAK': return 'outline'
      case 'COMPLETED': return 'secondary'
      default: return 'secondary'
    }
  }

  const calculateHours = (clockIn?: Date, clockOut?: Date) => {
    if (!clockIn || !clockOut) return 0
    const diff = clockOut.getTime() - clockIn.getTime()
    return Math.round(diff / (1000 * 60 * 60) * 100) / 100
  }

  const totalHoursToday = timeEntries
    .filter(entry => {
      const entryDate = new Date(entry.createdAt).toDateString()
      const today = new Date().toDateString()
      return entryDate === today && entry.type === 'CLOCK_OUT'
    })
    .reduce((total, entry) => total + calculateHours(entry.clockIn, entry.clockOut), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Time Clock Management</h2>
          <p className="text-muted-foreground">
            Track employee hours, breaks, and attendance
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Shifts</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeShifts.length}</div>
            <p className="text-xs text-muted-foreground">
              Currently clocked in
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hours Today</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHoursToday}</div>
            <p className="text-xs text-muted-foreground">
              Total hours worked today
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">On Break</CardTitle>
            <Coffee className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {activeShifts.filter(s => s.status === 'ON_BREAK').length}
            </div>
            <p className="text-xs text-muted-foreground">
              Currently on break
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96.5%</div>
            <p className="text-xs text-muted-foreground">
              This week's attendance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Active Shifts */}
      <Card>
        <CardHeader>
          <CardTitle>Active Shifts</CardTitle>
          <CardDescription>
            Employees currently clocked in
          </CardDescription>
        </CardHeader>
        <CardContent>
          {activeShifts.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="h-12 w-12 mx-auto mb-4" />
              <p>No active shifts at the moment</p>
            </div>
          ) : (
            <div className="space-y-4">
              {activeShifts.map((shift) => (
                <div key={shift.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>
                        {shift.employee.firstName[0]}{shift.employee.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">
                        {shift.employee.firstName} {shift.employee.lastName}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div 
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: shift.department.color }}
                        />
                        {shift.department.name}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{shift.startTime} - {shift.endTime}</div>
                    <div className="text-sm text-muted-foreground">
                      Clocked in: {shift.clockIn}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusColor(shift.status)}>
                      {shift.status.replace('_', ' ')}
                    </Badge>
                    <div className="flex gap-1">
                      {shift.status === 'CLOCKED_IN' && (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleClockAction(shift.employee.id, 'break_start')}
                          >
                            <Coffee className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleClockAction(shift.employee.id, 'out')}
                          >
                            <LogOut className="h-4 w-4" />
                          </Button>
                        </>
                      )}
                      {shift.status === 'ON_BREAK' && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleClockAction(shift.employee.id, 'break_end')}
                        >
                          <Coffee className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Time Entry History */}
      <Card>
        <CardHeader>
          <CardTitle>Time Entry History</CardTitle>
          <CardDescription>
            Recent clock-in and clock-out entries
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Shift</TableHead>
                  <TableHead>Hours</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {timeEntries.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback>
                            {entry.employee.firstName[0]}{entry.employee.lastName[0]}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="font-medium">
                            {entry.employee.firstName} {entry.employee.lastName}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {entry.employee.email}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getTypeIcon(entry.type)}
                        <Badge variant={getTypeColor(entry.type)}>
                          {entry.type.replace('_', ' ')}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell>
                      {entry.clockIn ? new Date(entry.clockIn).toLocaleTimeString() : 'N/A'}
                      {entry.clockOut && (
                        <div className="text-sm text-muted-foreground">
                          to {new Date(entry.clockOut).toLocaleTimeString()}
                        </div>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {entry.shift.shiftNumber}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {new Date(entry.shift.date).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      {calculateHours(entry.clockIn, entry.clockOut)}h
                    </TableCell>
                    <TableCell>
                      <Badge variant={entry.shift.status === 'COMPLETED' ? 'default' : 'secondary'}>
                        {entry.shift.status.replace('_', ' ')}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}