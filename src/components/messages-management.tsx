"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { 
  MessageSquare, 
  Send, 
  Search, 
  Plus, 
  Bell,
  Mail,
  AlertTriangle,
  CheckCircle,
  Clock,
  User,
  Users,
  Calendar
} from "lucide-react"
import { Employee } from "@/types"

interface Message {
  id: string
  fromUserId?: string
  fromEmployeeId?: string
  toEmployeeId?: string
  subject?: string
  content: string
  type: 'GENERAL' | 'HANDOVER' | 'TASK_ASSIGNMENT' | 'SCHEDULE_CHANGE' | 'URGENT'
  priority: 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'
  status: 'UNREAD' | 'READ' | 'ARCHIVED'
  createdAt: Date
  fromEmployee?: Employee
  toEmployee?: Employee
}

export default function MessagesManagement() {
  const [messages, setMessages] = useState<Message[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState("all")
  const [selectedPriority, setSelectedPriority] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [messageForm, setMessageForm] = useState({
    toEmployeeId: "",
    subject: "",
    content: "",
    type: "GENERAL" as const,
    priority: "NORMAL" as const
  })

  useEffect(() => {
    fetchMessages()
    fetchEmployees()
  }, [])

  const fetchMessages = async () => {
    try {
      setLoading(true)
      // Simulate API call
      setTimeout(() => {
        setMessages([
          {
            id: "1",
            fromEmployeeId: "emp1",
            toEmployeeId: "emp2",
            subject: "Shift Change Request",
            content: "I need to change my shift tomorrow from 9-5 to 8-4 due to a personal appointment. Please let me know if this is possible.",
            type: "SCHEDULE_CHANGE",
            priority: "HIGH",
            status: "UNREAD",
            createdAt: new Date("2024-01-15T10:30:00"),
            fromEmployee: {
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
            }
          },
          {
            id: "2",
            fromEmployeeId: "emp3",
            toEmployeeId: "emp1",
            subject: "Supply Shortage in Housekeeping",
            content: "We're running low on cleaning supplies. Need to order more detergent and trash bags by tomorrow.",
            type: "URGENT",
            priority: "URGENT",
            status: "READ",
            createdAt: new Date("2024-01-15T09:15:00"),
            fromEmployee: {
              id: "emp3",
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
            }
          },
          {
            id: "3",
            fromEmployeeId: "emp4",
            subject: "Team Meeting Reminder",
            content: "Reminder: Team meeting scheduled for Friday at 2 PM in the main conference room. Please prepare your department updates.",
            type: "GENERAL",
            priority: "NORMAL",
            status: "READ",
            createdAt: new Date("2024-01-14T14:00:00"),
            fromEmployee: {
              id: "emp4",
              firstName: "Emily",
              lastName: "Davis",
              email: "emily.d@hotel.com",
              departmentId: "dept3",
              positionId: "pos3",
              hireDate: new Date("2023-06-10"),
              status: "ACTIVE",
              hourlyRate: 20,
              maxHours: 40,
              createdAt: new Date("2023-06-10"),
              updatedAt: new Date("2024-01-15")
            }
          }
        ])
        setLoading(false)
      }, 1000)
    } catch (error) {
      console.error('Error fetching messages:', error)
      setLoading(false)
    }
  }

  const fetchEmployees = async () => {
    try {
      // Simulate API call
      setEmployees([
        {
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
        {
          id: "emp2",
          firstName: "John",
          lastName: "Smith",
          email: "john.s@hotel.com",
          departmentId: "dept1",
          positionId: "pos1",
          hireDate: new Date("2023-02-20"),
          status: "ACTIVE",
          hourlyRate: 24,
          maxHours: 40,
          createdAt: new Date("2023-02-20"),
          updatedAt: new Date("2024-01-15")
        },
        {
          id: "emp3",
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
        }
      ])
    } catch (error) {
      console.error('Error fetching employees:', error)
    }
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    
    try {
      // Simulate sending message
      const newMessage: Message = {
        id: Date.now().toString(),
        fromEmployeeId: "emp1", // Current user
        toEmployeeId: messageForm.toEmployeeId,
        subject: messageForm.subject,
        content: messageForm.content,
        type: messageForm.type,
        priority: messageForm.priority,
        status: "UNREAD",
        createdAt: new Date()
      }

      setMessages([newMessage, ...messages])
      setIsDialogOpen(false)
      setMessageForm({
        toEmployeeId: "",
        subject: "",
        content: "",
        type: "GENERAL",
        priority: "NORMAL"
      })
    } catch (error) {
      console.error('Error sending message:', error)
    }
  }

  const handleMarkAsRead = async (messageId: string) => {
    try {
      setMessages(messages.map(msg => 
        msg.id === messageId ? { ...msg, status: 'READ' as const } : msg
      ))
    } catch (error) {
      console.error('Error marking message as read:', error)
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'URGENT': return <AlertTriangle className="h-4 w-4" />
      case 'TASK_ASSIGNMENT': return <CheckCircle className="h-4 w-4" />
      case 'SCHEDULE_CHANGE': return <Calendar className="h-4 w-4" />
      case 'HANDOVER': return <Users className="h-4 w-4" />
      default: return <MessageSquare className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'URGENT': return 'destructive'
      case 'SCHEDULE_CHANGE': return 'default'
      case 'TASK_ASSIGNMENT': return 'default'
      case 'HANDOVER': return 'outline'
      default: return 'secondary'
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'URGENT': return 'destructive'
      case 'HIGH': return 'destructive'
      case 'NORMAL': return 'default'
      case 'LOW': return 'secondary'
      default: return 'secondary'
    }
  }

  const filteredMessages = messages.filter(message => {
    const matchesSearch = message.subject?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.fromEmployee?.firstName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesType = selectedType === "all" || message.type === selectedType
    const matchesPriority = selectedPriority === "all" || message.priority === selectedPriority
    const matchesStatus = selectedStatus === "all" || message.status === selectedStatus
    
    return matchesSearch && matchesType && matchesPriority && matchesStatus
  })

  const unreadCount = messages.filter(m => m.status === 'UNREAD').length
  const urgentCount = messages.filter(m => m.priority === 'URGENT').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Messages</h2>
          <p className="text-muted-foreground">
            Internal communication and notifications
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              New Message
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <form onSubmit={handleSendMessage}>
              <DialogHeader>
                <DialogTitle>Send New Message</DialogTitle>
                <DialogDescription>
                  Send a message to another employee
                </DialogDescription>
              </DialogHeader>
              
              <div className="grid gap-4 py-4">
                <div>
                  <Label htmlFor="toEmployee">To</Label>
                  <Select
                    value={messageForm.toEmployeeId}
                    onValueChange={(value) => setMessageForm({...messageForm, toEmployeeId: value})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select employee" />
                    </SelectTrigger>
                    <SelectContent>
                      {employees.map((emp) => (
                        <SelectItem key={emp.id} value={emp.id}>
                          {emp.firstName} {emp.lastName}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="subject">Subject</Label>
                  <Input
                    id="subject"
                    value={messageForm.subject}
                    onChange={(e) => setMessageForm({...messageForm, subject: e.target.value})}
                    placeholder="Message subject..."
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="type">Type</Label>
                    <Select
                      value={messageForm.type}
                      onValueChange={(value: any) => setMessageForm({...messageForm, type: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GENERAL">General</SelectItem>
                        <SelectItem value="HANDOVER">Handover</SelectItem>
                        <SelectItem value="TASK_ASSIGNMENT">Task Assignment</SelectItem>
                        <SelectItem value="SCHEDULE_CHANGE">Schedule Change</SelectItem>
                        <SelectItem value="URGENT">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label htmlFor="priority">Priority</Label>
                    <Select
                      value={messageForm.priority}
                      onValueChange={(value: any) => setMessageForm({...messageForm, priority: value})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="LOW">Low</SelectItem>
                        <SelectItem value="NORMAL">Normal</SelectItem>
                        <SelectItem value="HIGH">High</SelectItem>
                        <SelectItem value="URGENT">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="content">Message</Label>
                  <Textarea
                    id="content"
                    value={messageForm.content}
                    onChange={(e) => setMessageForm({...messageForm, content: e.target.value})}
                    placeholder="Type your message here..."
                    rows={4}
                    required
                  />
                </div>
              </div>
              
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Messages</CardTitle>
            <Mail className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{messages.length}</div>
            <p className="text-xs text-muted-foreground">
              In your inbox
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread</CardTitle>
            <Bell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{unreadCount}</div>
            <p className="text-xs text-muted-foreground">
              Need attention
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Urgent</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{urgentCount}</div>
            <p className="text-xs text-muted-foreground">
              High priority
            </p>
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
                  placeholder="Search messages..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="All Types" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="GENERAL">General</SelectItem>
                <SelectItem value="HANDOVER">Handover</SelectItem>
                <SelectItem value="TASK_ASSIGNMENT">Task Assignment</SelectItem>
                <SelectItem value="SCHEDULE_CHANGE">Schedule Change</SelectItem>
                <SelectItem value="URGENT">Urgent</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedPriority} onValueChange={setSelectedPriority}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="All Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Priority</SelectItem>
                <SelectItem value="LOW">Low</SelectItem>
                <SelectItem value="NORMAL">Normal</SelectItem>
                <SelectItem value="HIGH">High</SelectItem>
                <SelectItem value="URGENT">Urgent</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="UNREAD">Unread</SelectItem>
                <SelectItem value="READ">Read</SelectItem>
                <SelectItem value="ARCHIVED">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Messages List */}
      <Card>
        <CardHeader>
          <CardTitle>Messages</CardTitle>
          <CardDescription>
            Your inbox with internal communications
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex items-center justify-center h-32">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : filteredMessages.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <MessageSquare className="h-12 w-12 mx-auto mb-4" />
              <p>No messages found</p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredMessages.map((message) => (
                <div key={message.id} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-muted/50">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback>
                      {message.fromEmployee?.firstName[0]}{message.fromEmployee?.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {message.fromEmployee?.firstName} {message.fromEmployee?.lastName}
                        </span>
                        {message.subject && (
                          <span className="text-sm text-muted-foreground">• {message.subject}</span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">
                          {new Date(message.createdAt).toLocaleDateString()}
                        </span>
                        {message.status === 'UNREAD' && (
                          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {message.content}
                    </p>
                    <div className="flex items-center gap-2">
                      <Badge variant={getTypeColor(message.type)} className="text-xs">
                        {getTypeIcon(message.type)}
                        <span className="ml-1">{message.type.replace('_', ' ')}</span>
                      </Badge>
                      <Badge variant={getPriorityColor(message.priority)} className="text-xs">
                        {message.priority}
                      </Badge>
                      {message.status === 'UNREAD' && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleMarkAsRead(message.id)}
                          className="text-xs h-6"
                        >
                          Mark as read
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
    </div>
  )
}