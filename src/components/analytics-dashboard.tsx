"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Clock, 
  DollarSign, 
  CheckCircle, 
  AlertTriangle,
  Target,
  Calendar,
  Activity,
  PieChart,
  TrendingDown
} from "lucide-react"

interface AnalyticsData {
  employeeStats: {
    total: number
    active: number
    onLeave: number
    turnoverRate: number
  }
  shiftStats: {
    total: number
    completed: number
    inProgress: number
    scheduled: number
    noShow: number
    utilization: number
  }
  taskStats: {
    total: number
    completed: number
    inProgress: number
    overdue: number
    completionRate: number
  }
  financialStats: {
    laborCost: number
    overtimeCost: number
    efficiency: number
    budgetUtilization: number
  }
  departmentPerformance: Array<{
    name: string
    efficiency: number
    completionRate: number
    employeeCount: number
    color: string
  }>
  weeklyTrends: Array<{
    week: string
    shifts: number
    tasks: number
    laborCost: number
  }>
}

export default function AnalyticsDashboard() {
  const [analyticsData, setAnalyticsData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching analytics data
    const fetchAnalyticsData = async () => {
      setLoading(true)
      // In a real app, this would fetch from your API
      setTimeout(() => {
        setAnalyticsData({
          employeeStats: {
            total: 24,
            active: 22,
            onLeave: 2,
            turnoverRate: 8.3
          },
          shiftStats: {
            total: 156,
            completed: 142,
            inProgress: 8,
            scheduled: 4,
            noShow: 2,
            utilization: 91.2
          },
          taskStats: {
            total: 89,
            completed: 67,
            inProgress: 15,
            overdue: 7,
            completionRate: 75.3
          },
          financialStats: {
            laborCost: 15420,
            overtimeCost: 1240,
            efficiency: 94.1,
            budgetUtilization: 87.5
          },
          departmentPerformance: [
            { name: "Front Desk", efficiency: 96, completionRate: 88, employeeCount: 6, color: "#3B82F6" },
            { name: "Housekeeping", efficiency: 92, completionRate: 82, employeeCount: 8, color: "#10B981" },
            { name: "Restaurant", efficiency: 89, completionRate: 79, employeeCount: 5, color: "#F59E0B" },
            { name: "Maintenance", efficiency: 94, completionRate: 91, employeeCount: 3, color: "#EF4444" },
            { name: "Security", efficiency: 97, completionRate: 85, employeeCount: 2, color: "#8B5CF6" }
          ],
          weeklyTrends: [
            { week: "Week 1", shifts: 38, tasks: 22, laborCost: 3850 },
            { week: "Week 2", shifts: 42, tasks: 25, laborCost: 4120 },
            { week: "Week 3", shifts: 39, tasks: 21, laborCost: 3980 },
            { week: "Week 4", shifts: 37, tasks: 21, laborCost: 3470 }
          ]
        })
        setLoading(false)
      }, 1000)
    }

    fetchAnalyticsData()
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!analyticsData) {
    return <div>Error loading analytics data</div>
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Analytics Dashboard</h2>
        <p className="text-muted-foreground">
          Comprehensive insights into your hotel operations and performance
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Employees</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.employeeStats.total}</div>
            <p className="text-xs text-muted-foreground">
              {analyticsData.employeeStats.active} active • {analyticsData.employeeStats.turnoverRate}% turnover
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Shift Utilization</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.shiftStats.utilization}%</div>
            <p className="text-xs text-muted-foreground">
              {analyticsData.shiftStats.completed}/{analyticsData.shiftStats.total} shifts completed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Task Completion</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.taskStats.completionRate}%</div>
            <p className="text-xs text-muted-foreground">
              {analyticsData.taskStats.overdue} tasks overdue
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Labor Efficiency</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{analyticsData.financialStats.efficiency}%</div>
            <p className="text-xs text-muted-foreground">
              ${analyticsData.financialStats.overtimeCost} overtime cost
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="departments">Departments</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
          <TabsTrigger value="financial">Financial</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Employee Status */}
            <Card>
              <CardHeader>
                <CardTitle>Employee Status</CardTitle>
                <CardDescription>Current employee distribution</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Active</span>
                    <span className="text-sm text-muted-foreground">
                      {analyticsData.employeeStats.active} employees
                    </span>
                  </div>
                  <Progress 
                    value={(analyticsData.employeeStats.active / analyticsData.employeeStats.total) * 100} 
                    className="h-2" 
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">On Leave</span>
                    <span className="text-sm text-muted-foreground">
                      {analyticsData.employeeStats.onLeave} employees
                    </span>
                  </div>
                  <Progress 
                    value={(analyticsData.employeeStats.onLeave / analyticsData.employeeStats.total) * 100} 
                    className="h-2" 
                  />
                </div>
              </CardContent>
            </Card>

            {/* Shift Status */}
            <Card>
              <CardHeader>
                <CardTitle>Shift Status</CardTitle>
                <CardDescription>Current shift distribution</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Completed</span>
                    <span className="text-sm text-muted-foreground">
                      {analyticsData.shiftStats.completed} shifts
                    </span>
                  </div>
                  <Progress 
                    value={(analyticsData.shiftStats.completed / analyticsData.shiftStats.total) * 100} 
                    className="h-2" 
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">In Progress</span>
                    <span className="text-sm text-muted-foreground">
                      {analyticsData.shiftStats.inProgress} shifts
                    </span>
                  </div>
                  <Progress 
                    value={(analyticsData.shiftStats.inProgress / analyticsData.shiftStats.total) * 100} 
                    className="h-2" 
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium flex items-center gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      No Show
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {analyticsData.shiftStats.noShow} shifts
                    </span>
                  </div>
                  <Progress 
                    value={(analyticsData.shiftStats.noShow / analyticsData.shiftStats.total) * 100} 
                    className="h-2" 
                  />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Task Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Task Overview</CardTitle>
              <CardDescription>Task completion and status breakdown</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    {analyticsData.taskStats.total}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Tasks</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {analyticsData.taskStats.completed}
                  </div>
                  <div className="text-sm text-muted-foreground">Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">
                    {analyticsData.taskStats.inProgress}
                  </div>
                  <div className="text-sm text-muted-foreground">In Progress</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-red-600">
                    {analyticsData.taskStats.overdue}
                  </div>
                  <div className="text-sm text-muted-foreground">Overdue</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="departments" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Department Performance</CardTitle>
              <CardDescription>Efficiency and completion rates by department</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {analyticsData.departmentPerformance.map((dept) => (
                  <div key={dept.name} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-4 h-4 rounded-full"
                          style={{ backgroundColor: dept.color }}
                        />
                        <div>
                          <div className="font-medium">{dept.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {dept.employeeCount} employees
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium">{dept.efficiency}% efficiency</div>
                        <div className="text-sm text-muted-foreground">
                          {dept.completionRate}% completion
                        </div>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Efficiency</span>
                          <span>{dept.efficiency}%</span>
                        </div>
                        <Progress value={dept.efficiency} className="h-2" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Completion Rate</span>
                          <span>{dept.completionRate}%</span>
                        </div>
                        <Progress value={dept.completionRate} className="h-2" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Weekly Trends</CardTitle>
              <CardDescription>Performance trends over the last 4 weeks</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {analyticsData.weeklyTrends.map((week, index) => (
                  <div key={week.week} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="font-medium">{week.week}</div>
                      <div className="flex gap-4 text-sm">
                        <span>{week.shifts} shifts</span>
                        <span>{week.tasks} tasks</span>
                        <span>${week.laborCost.toLocaleString()} labor cost</span>
                      </div>
                    </div>
                    <div className="grid gap-2">
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Shift Activity</span>
                          <span>{Math.round((week.shifts / Math.max(...analyticsData.weeklyTrends.map(w => w.shifts))) * 100)}%</span>
                        </div>
                        <Progress 
                          value={(week.shifts / Math.max(...analyticsData.weeklyTrends.map(w => w.shifts))) * 100} 
                          className="h-2" 
                        />
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span>Task Load</span>
                          <span>{Math.round((week.tasks / Math.max(...analyticsData.weeklyTrends.map(w => w.tasks))) * 100)}%</span>
                        </div>
                        <Progress 
                          value={(week.tasks / Math.max(...analyticsData.weeklyTrends.map(w => w.tasks))) * 100} 
                          className="h-2" 
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Labor Costs</CardTitle>
                <CardDescription>Current period labor cost breakdown</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Regular Labor</span>
                    <span className="text-sm font-medium">
                      ${(analyticsData.financialStats.laborCost - analyticsData.financialStats.overtimeCost).toLocaleString()}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span>Overtime</span>
                      <span>${analyticsData.financialStats.overtimeCost.toLocaleString()}</span>
                    </div>
                    <Progress 
                      value={(analyticsData.financialStats.overtimeCost / analyticsData.financialStats.laborCost) * 100} 
                      className="h-2" 
                    />
                  </div>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Total Labor Cost</span>
                    <span className="font-bold">${analyticsData.financialStats.laborCost.toLocaleString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Budget Utilization</CardTitle>
                <CardDescription>Current budget vs actual spending</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Budget Utilization</span>
                    <span className="text-sm font-medium">{analyticsData.financialStats.budgetUtilization}%</span>
                  </div>
                  <Progress value={analyticsData.financialStats.budgetUtilization} className="h-3" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Efficiency Score</span>
                    <span className="text-sm font-medium">{analyticsData.financialStats.efficiency}%</span>
                  </div>
                  <Progress value={analyticsData.financialStats.efficiency} className="h-3" />
                </div>
                <div className="pt-2 border-t">
                  <div className="text-sm text-muted-foreground">
                    Labor efficiency is calculated based on task completion rates and shift utilization.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Financial Summary</CardTitle>
              <CardDescription>Key financial metrics and performance indicators</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">
                    ${analyticsData.financialStats.laborCost.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Labor Cost</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">
                    ${analyticsData.financialStats.overtimeCost.toLocaleString()}
                  </div>
                  <div className="text-sm text-muted-foreground">Overtime Cost</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">
                    {analyticsData.financialStats.efficiency}%
                  </div>
                  <div className="text-sm text-muted-foreground">Efficiency</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {analyticsData.financialStats.budgetUtilization}%
                  </div>
                  <div className="text-sm text-muted-foreground">Budget Used</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}