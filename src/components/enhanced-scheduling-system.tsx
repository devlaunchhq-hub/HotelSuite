"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { 
  Plus, 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  Settings, 
  RefreshCw,
  Save,
  X,
  Edit,
  Trash2,
  User,
  Building,
  AlertTriangle,
  Search,
  Filter,
  Copy,
  CheckCircle,
  Clock as ClockIcon
} from "lucide-react"
import { Shift, Department, Employee, ShiftStatus } from "@/types"
import EnhancedCalendar from "@/components/enhanced-calendar"

interface ShiftFormData {
  departmentId: string
  employeeId?: string
  date: string
  startTime: string
  endTime: string
  breakTime: number
  overtime: number
  notes?: string
  status: ShiftStatus
}

interface AutoGenerateFormData {
  departmentId: string
  startDate: string
  endDate: string
  shiftTemplate: {
    morning?: {
      startTime: string
      endTime: string
      requiredStaff: number
    }
    afternoon?: {
      startTime: string
      endTime: string
      requiredStaff: number
    }
    evening?: {
      startTime: string
      endTime: string
      requiredStaff: number
    }
    night?: {
      startTime: string
      endTime: string
      requiredStaff: number
    }
  }
  considerPreferences: boolean
  avoidOvertime: boolean
  maxHoursPerWeek: number
  prioritizeFairDistribution: boolean
}

// Placeholder data
const placeholderDepartments: Department[] = [
  {
    id: "dept1",
    name: "Front Desk",
    description: "Guest reception and check-in/out services",
    color: "#3B82F6",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "dept2",
    name: "Housekeeping",
    description: "Room cleaning and maintenance",
    color: "#10B981",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "dept3",
    name: "Restaurant",
    description: "Dining services and kitchen operations",
    color: "#F59E0B",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "dept4",
    name: "Maintenance",
    description: "Facility maintenance and repairs",
    color: "#EF4444",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "dept5",
    name: "Security",
    description: "Hotel security and safety",
    color: "#8B5CF6",
    createdAt: new Date(),
    updatedAt: new Date()
  }
]

const placeholderEmployees: Employee[] = [
  {
    id: "emp1",
    employeeId: "FD001",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.j@hotel.com",
    positionId: "pos1",
    departmentId: "dept1",
    hireDate: new Date("2023-01-15"),
    status: "ACTIVE",
    hourlyRate: 25,
    maxHours: 40,
    createdAt: new Date("2023-01-15"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "emp2",
    employeeId: "FD002",
    firstName: "Michael",
    lastName: "Chen",
    email: "michael.c@hotel.com",
    positionId: "pos1",
    departmentId: "dept1",
    hireDate: new Date("2023-03-20"),
    status: "ACTIVE",
    hourlyRate: 24,
    maxHours: 40,
    createdAt: new Date("2023-03-20"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "emp3",
    employeeId: "HK001",
    firstName: "Maria",
    lastName: "Garcia",
    email: "maria.g@hotel.com",
    positionId: "pos2",
    departmentId: "dept2",
    hireDate: new Date("2022-11-10"),
    status: "ACTIVE",
    hourlyRate: 22,
    maxHours: 40,
    createdAt: new Date("2022-11-10"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "emp4",
    employeeId: "HK002",
    firstName: "James",
    lastName: "Wilson",
    email: "james.w@hotel.com",
    positionId: "pos2",
    departmentId: "dept2",
    hireDate: new Date("2023-06-01"),
    status: "ACTIVE",
    hourlyRate: 21,
    maxHours: 35,
    createdAt: new Date("2023-06-01"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "emp5",
    employeeId: "RES001",
    firstName: "Emily",
    lastName: "Davis",
    email: "emily.d@hotel.com",
    positionId: "pos3",
    departmentId: "dept3",
    hireDate: new Date("2023-02-14"),
    status: "ACTIVE",
    hourlyRate: 28,
    maxHours: 45,
    createdAt: new Date("2023-02-14"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "emp6",
    employeeId: "MAINT001",
    firstName: "Robert",
    lastName: "Taylor",
    email: "robert.t@hotel.com",
    positionId: "pos4",
    departmentId: "dept4",
    hireDate: new Date("2022-08-30"),
    status: "ACTIVE",
    hourlyRate: 30,
    maxHours: 40,
    createdAt: new Date("2022-08-30"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "emp7",
    employeeId: "SEC001",
    firstName: "David",
    lastName: "Brown",
    email: "david.b@hotel.com",
    positionId: "pos5",
    departmentId: "dept5",
    hireDate: new Date("2023-04-18"),
    status: "ACTIVE",
    hourlyRate: 26,
    maxHours: 40,
    createdAt: new Date("2023-04-18"),
    updatedAt: new Date("2024-01-15")
  },
  {
    id: "emp8",
    employeeId: "HK003",
    firstName: "Lisa",
    lastName: "Anderson",
    email: "lisa.a@hotel.com",
    positionId: "pos2",
    departmentId: "dept2",
    hireDate: new Date("2023-09-05"),
    status: "ACTIVE",
    hourlyRate: 20,
    maxHours: 30,
    createdAt: new Date("2023-09-05"),
    updatedAt: new Date("2024-01-15")
  }
]

const placeholderShifts: Shift[] = [
  {
    id: "shift1",
    shiftNumber: "SH-2024-001",
    departmentId: "dept1",
    employeeId: "emp1",
    date: new Date("2024-01-15"),
    startTime: "07:00",
    endTime: "15:00",
    status: "SCHEDULED",
    breakTime: 30,
    overtime: 0,
    notes: "Morning shift - guest check-in focus",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
    department: placeholderDepartments[0],
    employee: placeholderEmployees[0]
  },
  {
    id: "shift2",
    shiftNumber: "SH-2024-002",
    departmentId: "dept1",
    employeeId: "emp2",
    date: new Date("2024-01-15"),
    startTime: "15:00",
    endTime: "23:00",
    status: "SCHEDULED",
    breakTime: 30,
    overtime: 0,
    notes: "Evening shift - check-out focus",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
    department: placeholderDepartments[0],
    employee: placeholderEmployees[1]
  },
  {
    id: "shift3",
    shiftNumber: "SH-2024-003",
    departmentId: "dept2",
    employeeId: "emp3",
    date: new Date("2024-01-15"),
    startTime: "08:00",
    endTime: "16:00",
    status: "SCHEDULED",
    breakTime: 45,
    overtime: 0,
    notes: "Standard housekeeping shift - floors 1-5",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
    department: placeholderDepartments[1],
    employee: placeholderEmployees[2]
  },
  {
    id: "shift4",
    shiftNumber: "SH-2024-004",
    departmentId: "dept3",
    employeeId: "emp5",
    date: new Date("2024-01-15"),
    startTime: "11:00",
    endTime: "19:00",
    status: "SCHEDULED",
    breakTime: 60,
    overtime: 0,
    notes: "Lunch and dinner service",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-10"),
    department: placeholderDepartments[2],
    employee: placeholderEmployees[4]
  }
]

export default function EnhancedSchedulingSystem() {
  const [shifts, setShifts] = useState<Shift[]>(placeholderShifts)
  const [departments, setDepartments] = useState<Department[]>(placeholderDepartments)
  const [employees, setEmployees] = useState<Employee[]>(placeholderEmployees)
  const [loading, setLoading] = useState(false)
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedDepartment, setSelectedDepartment] = useState("all")
  const [isShiftDialogOpen, setIsShiftDialogOpen] = useState(false)
  const [isAutoGenerateDialogOpen, setIsAutoGenerateDialogOpen] = useState(false)
  const [editingShift, setEditingShift] = useState<Shift | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [shiftForm, setShiftForm] = useState<ShiftFormData>({
    departmentId: "",
    employeeId: "unassigned",
    date: new Date().toISOString().split('T')[0],
    startTime: "09:00",
    endTime: "17:00",
    breakTime: 30,
    overtime: 0,
    notes: "",
    status: "SCHEDULED"
  })
  const [autoGenerateForm, setAutoGenerateForm] = useState<AutoGenerateFormData>({
    departmentId: "",
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    shiftTemplate: {
      morning: {
        startTime: "07:00",
        endTime: "15:00",
        requiredStaff: 2
      },
      afternoon: {
        startTime: "15:00",
        endTime: "23:00",
        requiredStaff: 2
      },
      evening: {
        startTime: "23:00",
        endTime: "07:00",
        requiredStaff: 1
      }
    },
    considerPreferences: true,
    avoidOvertime: true,
    maxHoursPerWeek: 40,
    prioritizeFairDistribution: true
  })

  // Generate shift number
  const generateShiftNumber = () => {
    const year = new Date().getFullYear()
    const shiftCount = shifts.length + 1
    return `SH-${year}-${String(shiftCount).padStart(3, '0')}`
  }

  const handleShiftSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const newShift: Shift = {
        id: editingShift?.id || `shift${Date.now()}`,
        shiftNumber: editingShift?.shiftNumber || generateShiftNumber(),
        departmentId: shiftForm.departmentId,
        employeeId: shiftForm.employeeId === "unassigned" ? undefined : shiftForm.employeeId,
        date: new Date(shiftForm.date),
        startTime: shiftForm.startTime,
        endTime: shiftForm.endTime,
        status: shiftForm.status,
        breakTime: shiftForm.breakTime,
        overtime: shiftForm.overtime,
        notes: shiftForm.notes,
        createdAt: editingShift?.createdAt || new Date(),
        updatedAt: new Date(),
        department: departments.find(d => d.id === shiftForm.departmentId),
        employee: employees.find(e => e.id === shiftForm.employeeId)
      }

      if (editingShift) {
        // Update existing shift
        setShifts(shifts.map(s => s.id === editingShift.id ? newShift : s))
      } else {
        // Add new shift
        setShifts([...shifts, newShift])
      }

      setIsShiftDialogOpen(false)
      resetShiftForm()
    } catch (error) {
      console.error('Error saving shift:', error)
      alert('Failed to save shift')
    }
  }

  const handleAutoGenerate = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      const newShifts: Shift[] = []
      const startDate = new Date(autoGenerateForm.startDate)
      const endDate = new Date(autoGenerateForm.endDate)
      
      for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 1)) {
        Object.entries(autoGenerateForm.shiftTemplate).forEach(([shiftType, template]) => {
          for (let i = 0; i < template.requiredStaff; i++) {
            const departmentEmployees = employees.filter(emp => emp.departmentId === autoGenerateForm.departmentId)
            const randomEmployee = departmentEmployees[Math.floor(Math.random() * departmentEmployees.length)]
            
            const newShift: Shift = {
              id: `shift${Date.now()}_${shiftType}_${i}`,
              shiftNumber: generateShiftNumber(),
              departmentId: autoGenerateForm.departmentId,
              employeeId: randomEmployee?.id,
              date: new Date(date),
              startTime: template.startTime,
              endTime: template.endTime,
              status: "SCHEDULED",
              breakTime: 30,
              overtime: 0,
              notes: `Auto-generated ${shiftType} shift`,
              createdAt: new Date(),
              updatedAt: new Date(),
              department: departments.find(d => d.id === autoGenerateForm.departmentId),
              employee: randomEmployee
            }
            newShifts.push(newShift)
          }
        })
      }
      
      setShifts([...shifts, ...newShifts])
      setIsAutoGenerateDialogOpen(false)
      alert(`Schedule generated successfully! Created ${newShifts.length} shifts.`)
    } catch (error) {
      console.error('Error generating schedule:', error)
      alert('Failed to generate schedule')
    }
  }

  const handleEditShift = (shift: Shift) => {
    setEditingShift(shift)
    setShiftForm({
      departmentId: shift.departmentId,
      employeeId: shift.employeeId || "unassigned",
      date: shift.date.toISOString().split('T')[0],
      startTime: shift.startTime,
      endTime: shift.endTime,
      breakTime: shift.breakTime,
      overtime: shift.overtime,
      notes: shift.notes || "",
      status: shift.status
    })
    setIsShiftDialogOpen(true)
  }

  const handleDeleteShift = async (shiftId: string) => {
    if (confirm('Are you sure you want to delete this shift?')) {
      try {
        setShifts(shifts.filter(s => s.id !== shiftId))
      } catch (error) {
        console.error('Error deleting shift:', error)
        alert('Failed to delete shift')
      }
    }
  }

  const handleAddShift = (date: Date) => {
    setEditingShift(null)
    setShiftForm({
      ...shiftForm,
      date: date.toISOString().split('T')[0]
    })
    setIsShiftDialogOpen(true)
  }

  const resetShiftForm = () => {
    setEditingShift(null)
    setShiftForm({
      departmentId: "",
      employeeId: "unassigned",
      date: new Date().toISOString().split('T')[0],
      startTime: "09:00",
      endTime: "17:00",
      breakTime: 30,
      overtime: 0,
      notes: "",
      status: "SCHEDULED"
    })
  }

  const getShiftsForDate = (date: Date) => {
    return shifts.filter(shift => {
      const shiftDate = new Date(shift.date)
      return shiftDate.toDateString() === date.toDateString()
    })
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

  const getDepartmentColor = (departmentId: string) => {
    const dept = departments.find(d => d.id === departmentId)
    return dept?.color || '#3B82F6'
  }

  const filteredEmployees = employees.filter(emp => 
    !shiftForm.departmentId || emp.departmentId === shiftForm.departmentId
  )

  // Filter shifts based on search and department
  const filteredShifts = shifts.filter(shift => {
    const matchesSearch = !searchTerm || 
      shift.shiftNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (shift.employee && `${shift.employee.firstName} ${shift.employee.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (shift.department && shift.department.name.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesDepartment = selectedDepartment === "all" || shift.departmentId === selectedDepartment
    
    return matchesSearch && matchesDepartment
  })

  // Calculate statistics
  const totalShifts = filteredShifts.length
  const scheduledShifts = filteredShifts.filter(s => s.status === 'SCHEDULED').length
  const inProgressShifts = filteredShifts.filter(s => s.status === 'IN_PROGRESS').length
  const completedShifts = filteredShifts.filter(s => s.status === 'COMPLETED').length
  const totalHours = filteredShifts.reduce((sum, shift) => {
    const start = new Date(`2000-01-01 ${shift.startTime}`)
    const end = new Date(`2000-01-01 ${shift.endTime}`)
    const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60) - (shift.breakTime / 60)
    return sum + hours
  }, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Enhanced Scheduling System</h2>
          <p className="text-muted-foreground">
            Manage and automate employee schedules with advanced calendar view
          </p>
        </div>
        <div className="flex gap-2">
          <Dialog open={isAutoGenerateDialogOpen} onOpenChange={setIsAutoGenerateDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <RefreshCw className="mr-2 h-4 w-4" />
                Auto Generate
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[600px]">
              <form onSubmit={handleAutoGenerate}>
                <DialogHeader>
                  <DialogTitle>Auto Generate Schedule</DialogTitle>
                  <DialogDescription>
                    Automatically generate shifts based on templates and employee availability
                  </DialogDescription>
                </DialogHeader>
                
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="dept">Department</Label>
                      <Select
                        value={autoGenerateForm.departmentId}
                        onValueChange={(value) => setAutoGenerateForm({...autoGenerateForm, departmentId: value})}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select department" />
                        </SelectTrigger>
                        <SelectContent>
                          {departments.map((dept) => (
                            <SelectItem key={dept.id} value={dept.id}>
                              {dept.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="maxHours">Max Hours/Week</Label>
                      <Input
                        id="maxHours"
                        type="number"
                        value={autoGenerateForm.maxHoursPerWeek}
                        onChange={(e) => setAutoGenerateForm({...autoGenerateForm, maxHoursPerWeek: parseInt(e.target.value) || 40})}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="startDate">Start Date</Label>
                      <Input
                        id="startDate"
                        type="date"
                        value={autoGenerateForm.startDate}
                        onChange={(e) => setAutoGenerateForm({...autoGenerateForm, startDate: e.target.value})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="endDate">End Date</Label>
                      <Input
                        id="endDate"
                        type="date"
                        value={autoGenerateForm.endDate}
                        onChange={(e) => setAutoGenerateForm({...autoGenerateForm, endDate: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-medium">Shift Templates</h4>
                    {Object.entries(autoGenerateForm.shiftTemplate).map(([shiftType, template]) => (
                      <div key={shiftType} className="grid grid-cols-3 gap-2">
                        <div>
                          <Label className="capitalize">{shiftType}</Label>
                          <div className="flex gap-1">
                            <Input
                              type="time"
                              value={template.startTime}
                              onChange={(e) => setAutoGenerateForm({
                                ...autoGenerateForm,
                                shiftTemplate: {
                                  ...autoGenerateForm.shiftTemplate,
                                  [shiftType]: { ...template, startTime: e.target.value }
                                }
                              })}
                            />
                            <span>to</span>
                            <Input
                              type="time"
                              value={template.endTime}
                              onChange={(e) => setAutoGenerateForm({
                                ...autoGenerateForm,
                                shiftTemplate: {
                                  ...autoGenerateForm.shiftTemplate,
                                  [shiftType]: { ...template, endTime: e.target.value }
                                }
                              })}
                            />
                          </div>
                        </div>
                        <div>
                          <Label>Staff Required</Label>
                          <Input
                            type="number"
                            value={template.requiredStaff}
                            onChange={(e) => setAutoGenerateForm({
                              ...autoGenerateForm,
                              shiftTemplate: {
                                ...autoGenerateForm.shiftTemplate,
                                [shiftType]: { ...template, requiredStaff: parseInt(e.target.value) || 1 }
                              }
                            })}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <DialogFooter>
                  <Button type="button" variant="outline" onClick={() => setIsAutoGenerateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button type="submit">Generate Schedule</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>

          <Button onClick={() => handleAddShift(selectedDate)}>
            <Plus className="mr-2 h-4 w-4" />
            Add Shift
          </Button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Shifts</CardTitle>
            <CalendarIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalShifts}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scheduledShifts}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <ClockIcon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressShifts}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedShifts}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hours</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalHours.toFixed(1)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search shifts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
              <SelectTrigger className="w-[200px]">
                <SelectValue placeholder="All Departments" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Departments</SelectItem>
                {departments.map((dept) => (
                  <SelectItem key={dept.id} value={dept.id}>
                    {dept.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Calendar */}
      <EnhancedCalendar
        shifts={filteredShifts}
        departments={departments}
        employees={employees}
        selectedDate={selectedDate}
        onDateSelect={setSelectedDate}
        onEditShift={handleEditShift}
        onDeleteShift={handleDeleteShift}
        onAddShift={handleAddShift}
      />

      {/* Shift Form Dialog */}
      <Dialog open={isShiftDialogOpen} onOpenChange={setIsShiftDialogOpen}>
        <DialogContent className="sm:max-w-[600px]">
          <form onSubmit={handleShiftSubmit}>
            <DialogHeader>
              <DialogTitle>
                {editingShift ? 'Edit Shift' : 'Add New Shift'}
              </DialogTitle>
              <DialogDescription>
                {editingShift ? 'Update shift information' : 'Create a new shift assignment'}
              </DialogDescription>
            </DialogHeader>
            
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="shiftNumber">Shift Number</Label>
                  <Input
                    id="shiftNumber"
                    value={editingShift?.shiftNumber || generateShiftNumber()}
                    disabled
                    className="bg-muted"
                  />
                </div>
                <div>
                  <Label htmlFor="status">Status</Label>
                  <Select
                    value={shiftForm.status}
                    onValueChange={(value) => setShiftForm({...shiftForm, status: value as ShiftStatus})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="SCHEDULED">Scheduled</SelectItem>
                      <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                      <SelectItem value="COMPLETED">Completed</SelectItem>
                      <SelectItem value="CANCELLED">Cancelled</SelectItem>
                      <SelectItem value="NO_SHOW">No Show</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div>
                <Label htmlFor="department">Department</Label>
                <Select
                  value={shiftForm.departmentId}
                  onValueChange={(value) => setShiftForm({...shiftForm, departmentId: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select department" />
                  </SelectTrigger>
                  <SelectContent>
                    {departments.map((dept) => (
                      <SelectItem key={dept.id} value={dept.id}>
                        {dept.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="employee">Employee (Optional)</Label>
                <Select
                  value={shiftForm.employeeId}
                  onValueChange={(value) => setShiftForm({...shiftForm, employeeId: value})}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select employee" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unassigned">Unassigned</SelectItem>
                    {filteredEmployees.map((emp) => (
                      <SelectItem key={emp.id} value={emp.id}>
                        {emp.firstName} {emp.lastName} (ID: {emp.employeeId})
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={shiftForm.date}
                  onChange={(e) => setShiftForm({...shiftForm, date: e.target.value})}
                  required
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startTime">Start Time</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={shiftForm.startTime}
                    onChange={(e) => setShiftForm({...shiftForm, startTime: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="endTime">End Time</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={shiftForm.endTime}
                    onChange={(e) => setShiftForm({...shiftForm, endTime: e.target.value})}
                    required
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="breakTime">Break Time (minutes)</Label>
                  <Input
                    id="breakTime"
                    type="number"
                    value={shiftForm.breakTime}
                    onChange={(e) => setShiftForm({...shiftForm, breakTime: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="overtime">Overtime (minutes)</Label>
                  <Input
                    id="overtime"
                    type="number"
                    value={shiftForm.overtime}
                    onChange={(e) => setShiftForm({...shiftForm, overtime: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
              
              <div>
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  value={shiftForm.notes}
                  onChange={(e) => setShiftForm({...shiftForm, notes: e.target.value})}
                  placeholder="Additional notes..."
                  rows={3}
                />
              </div>
            </div>
            
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsShiftDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit">
                {editingShift ? 'Update' : 'Create'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}