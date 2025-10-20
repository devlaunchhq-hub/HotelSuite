"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { 
  Calendar, 
  Users, 
  Clock, 
  CheckSquare, 
  MessageSquare, 
  BarChart3, 
  Settings, 
  Bell,
  Search,
  Plus,
  Filter,
  Download
} from "lucide-react"
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import EmployeeManagement from "@/components/employee-management"
import EnhancedSchedulingSystem from "@/components/enhanced-scheduling-system"
import TaskManagement from "@/components/task-management"
import TimeClockManagement from "@/components/time-clock-management"
import MessagesManagement from "@/components/messages-management"
import AnalyticsDashboard from "@/components/analytics-dashboard"
import SettingsManagement from "@/components/settings-management"

const menuItems = [
  {
    title: "Dashboard",
    icon: BarChart3,
    value: "dashboard"
  },
  {
    title: "Schedule",
    icon: Calendar,
    value: "schedule"
  },
  {
    title: "Employees",
    icon: Users,
    value: "employees"
  },
  {
    title: "Time Clock",
    icon: Clock,
    value: "timeclock"
  },
  {
    title: "Tasks",
    icon: CheckSquare,
    value: "tasks"
  },
  {
    title: "Messages",
    icon: MessageSquare,
    value: "messages"
  },
  {
    title: "Analytics",
    icon: BarChart3,
    value: "analytics"
  },
  {
    title: "Settings",
    icon: Settings,
    value: "settings"
  }
]

const recentShifts = [
  {
    id: 1,
    employee: "Sarah Johnson",
    department: "Front Desk",
    time: "08:00 - 16:00",
    status: "In Progress"
  },
  {
    id: 2,
    employee: "Mike Chen",
    department: "Housekeeping",
    time: "09:00 - 17:00",
    status: "Scheduled"
  },
  {
    id: 3,
    employee: "Emily Davis",
    department: "Restaurant",
    time: "16:00 - 24:00",
    status: "Scheduled"
  }
]

const pendingTasks = [
  {
    id: 1,
    title: "Check inventory supplies",
    assignedTo: "Housekeeping Team",
    priority: "High",
    dueDate: "Today"
  },
  {
    id: 2,
    title: "Prepare monthly staff schedule",
    assignedTo: "Manager",
    priority: "Medium",
    dueDate: "Tomorrow"
  },
  {
    id: 3,
    title: "Review guest feedback",
    assignedTo: "Front Desk",
    priority: "Low",
    dueDate: "This Week"
  }
]

const recentMessages = [
  {
    id: 1,
    from: "Sarah Johnson",
    subject: "Shift change request",
    time: "2 hours ago",
    unread: true
  },
  {
    id: 2,
    from: "Mike Chen",
    subject: "Supply shortage",
    time: "4 hours ago",
    unread: true
  },
  {
    id: 3,
    from: "Emily Davis",
    subject: "Team meeting reminder",
    time: "1 day ago",
    unread: false
  }
]

export default function HotelShiftDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")

  const handleNavigation = (value: string) => {
    setActiveTab(value)
  }

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <Sidebar>
          <SidebarContent>
            <div className="p-4">
              <h1 className="text-xl font-bold">Hotel-Suite</h1>
              <p className="text-sm text-muted-foreground">Streamline your hotel operations</p>
            </div>
            <SidebarGroup>
              <SidebarGroupLabel>Main Menu</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton 
                        className={activeTab === item.value ? "bg-primary text-primary-foreground" : ""}
                        onClick={() => handleNavigation(item.value)}
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center">
              <SidebarTrigger className="mr-4" />
              <div className="flex flex-1 items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <input
                      placeholder="Search..."
                      className="pl-8 h-9 w-[200px] lg:w-[300px] rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    />
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Button variant="outline" size="icon">
                    <Bell className="h-4 w-4" />
                  </Button>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="/avatars/01.png" alt="User" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div className="hidden md:block">
                      <p className="text-sm font-medium">John Doe</p>
                      <p className="text-xs text-muted-foreground">Manager</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 overflow-auto p-6">
            {activeTab === "dashboard" && (
              <div className="space-y-6">
                {/* Page Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
                    <p className="text-muted-foreground">
                      Welcome back! Here's what's happening with your hotel operations today.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline">
                      <Download className="mr-2 h-4 w-4" />
                      Export Report
                    </Button>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      New Shift
                    </Button>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
                      <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">24</div>
                      <p className="text-xs text-muted-foreground">
                        +2 from last month
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Active Shifts</CardTitle>
                      <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">12</div>
                      <p className="text-xs text-muted-foreground">
                        3 in progress
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
                      <CheckSquare className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">8</div>
                      <p className="text-xs text-muted-foreground">
                        2 high priority
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">Staff Satisfaction</CardTitle>
                      <BarChart3 className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">94%</div>
                      <p className="text-xs text-muted-foreground">
                        +1% from last week
                      </p>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                  {/* Recent Shifts */}
                  <Card className="col-span-4">
                    <CardHeader>
                      <CardTitle>Recent Shifts</CardTitle>
                      <CardDescription>
                        Latest shift assignments and status updates
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {recentShifts.map((shift) => (
                          <div key={shift.id} className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                              <Avatar className="h-10 w-10">
                                <AvatarFallback>{shift.employee.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-medium">{shift.employee}</p>
                                <p className="text-sm text-muted-foreground">{shift.department}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm">{shift.time}</p>
                              <Badge variant={shift.status === "In Progress" ? "default" : "secondary"}>
                                {shift.status}
                              </Badge>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Pending Tasks */}
                  <Card className="col-span-3">
                    <CardHeader>
                      <CardTitle>Pending Tasks</CardTitle>
                      <CardDescription>
                        Tasks that need attention
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {pendingTasks.map((task) => (
                          <div key={task.id} className="space-y-2">
                            <div className="flex items-center justify-between">
                              <p className="font-medium text-sm">{task.title}</p>
                              <Badge variant={task.priority === "High" ? "destructive" : task.priority === "Medium" ? "default" : "secondary"}>
                                {task.priority}
                              </Badge>
                            </div>
                            <div className="flex items-center justify-between text-xs text-muted-foreground">
                              <span>{task.assignedTo}</span>
                              <span>{task.dueDate}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "schedule" && <EnhancedSchedulingSystem />}
            {activeTab === "employees" && <EmployeeManagement />}
            {activeTab === "timeclock" && <TimeClockManagement />}
            {activeTab === "tasks" && <TaskManagement />}
            {activeTab === "messages" && <MessagesManagement />}
            {activeTab === "analytics" && <AnalyticsDashboard />}
            {activeTab === "settings" && <SettingsManagement />}
          </main>
        </div>
      </div>
    </SidebarProvider>
  )
}