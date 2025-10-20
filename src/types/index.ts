export interface User {
  id: string
  email: string
  name?: string
  role: UserRole
  createdAt: Date
  updatedAt: Date
}

export interface Employee {
  id: string
  userId?: string
  employeeId: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  positionId: string
  departmentId: string
  hireDate: Date
  status: EmployeeStatus
  hourlyRate: number
  maxHours: number
  createdAt: Date
  updatedAt: Date
  department?: Department
  position?: Position
  user?: User
  skills?: EmployeeSkill[]
  availability?: Availability[]
  _count?: {
    shifts: number
    tasks: number
    timeOffRequests: number
    performanceReviews: number
  }
}

export interface Department {
  id: string
  name: string
  description?: string
  color: string
  createdAt: Date
  updatedAt: Date
  _count?: {
    employees: number
    shifts: number
    tasks: number
    positions: number
  }
}

export interface Position {
  id: string
  title: string
  description?: string
  departmentId: string
  baseSalary?: number
  createdAt: Date
  updatedAt: Date
  department?: Department
  _count?: {
    employees: number
  }
}

export interface Skill {
  id: string
  name: string
  category: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

export interface EmployeeSkill {
  id: string
  employeeId: string
  skillId: string
  level: SkillLevel
  createdAt: Date
  updatedAt: Date
  employee?: Employee
  skill?: Skill
}

export interface Availability {
  id: string
  employeeId: string
  dayOfWeek: number
  startTime: string
  endTime: string
  createdAt: Date
  updatedAt: Date
  employee?: Employee
}

export interface Shift {
  id: string
  shiftNumber: string
  departmentId: string
  employeeId?: string
  date: Date
  startTime: string
  endTime: string
  status: ShiftStatus
  breakTime: number
  overtime: number
  notes?: string
  createdAt: Date
  updatedAt: Date
  department?: Department
  employee?: Employee
  tasks?: Task[]
  handovers?: Handover[]
  timeClockEntries?: TimeClockEntry[]
}

export interface TimeClockEntry {
  id: string
  shiftId: string
  employeeId: string
  clockIn?: Date
  clockOut?: Date
  type: TimeClockType
  notes?: string
  createdAt: Date
  updatedAt: Date
  shift?: Shift
  employee?: Employee
}

export interface Handover {
  id: string
  shiftId: string
  fromEmployeeId: string
  toEmployeeId: string
  notes: string
  priority: HandoverPriority
  status: HandoverStatus
  completedAt?: Date
  createdAt: Date
  updatedAt: Date
  shift?: Shift
  fromEmployee?: Employee
  toEmployee?: Employee
}

export interface Task {
  id: string
  title: string
  description?: string
  departmentId: string
  shiftId?: string
  assignedToId?: string
  createdById?: string
  priority: TaskPriority
  status: TaskStatus
  dueDate?: Date
  completedAt?: Date
  estimatedTime?: number
  actualTime?: number
  notes?: string
  createdAt: Date
  updatedAt: Date
  department?: Department
  shift?: Shift
  assignedTo?: Employee
  createdBy?: Employee
}

export interface TimeOffRequest {
  id: string
  employeeId: string
  type: TimeOffType
  startDate: Date
  endDate: Date
  reason: string
  status: TimeOffStatus
  approvedById?: string
  approvedAt?: Date
  rejectedReason?: string
  createdAt: Date
  updatedAt: Date
  employee?: Employee
  approver?: User
}

export interface PerformanceReview {
  id: string
  employeeId: string
  reviewerId: string
  period: string
  rating: number
  comments?: string
  goals?: string
  achievements?: string
  improvements?: string
  createdAt: Date
  updatedAt: Date
  employee?: Employee
  reviewer?: Employee
}

export interface Message {
  id: string
  fromUserId?: string
  fromEmployeeId?: string
  toEmployeeId?: string
  subject?: string
  content: string
  type: MessageType
  priority: MessagePriority
  status: MessageStatus
  createdAt: Date
  updatedAt: Date
  fromUser?: User
  fromEmployee?: Employee
  toEmployee?: Employee
}

export interface Notification {
  id: string
  userId?: string
  employeeId?: string
  title: string
  message: string
  type: NotificationType
  isRead: boolean
  createdAt: Date
  updatedAt: Date
  user?: User
  employee?: Employee
}

export interface AuditLog {
  id: string
  userId?: string
  employeeId?: string
  action: string
  entityType: string
  entityId: string
  oldValues?: string
  newValues?: string
  ipAddress?: string
  userAgent?: string
  createdAt: Date
  user?: User
  employee?: Employee
}

export interface ComplianceReport {
  id: string
  type: ComplianceType
  period: string
  data: string
  status: ReportStatus
  generatedById?: string
  createdAt: Date
  updatedAt: Date
  generatedBy?: User
}

// Enums
export enum UserRole {
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  SUPERVISOR = 'SUPERVISOR',
  STAFF = 'STAFF'
}

export enum EmployeeStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  ON_LEAVE = 'ON_LEAVE',
  TERMINATED = 'TERMINATED'
}

export enum SkillLevel {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
  EXPERT = 'EXPERT'
}

export enum ShiftStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW'
}

export enum TimeClockType {
  CLOCK_IN = 'CLOCK_IN',
  CLOCK_OUT = 'CLOCK_OUT',
  BREAK_START = 'BREAK_START',
  BREAK_END = 'BREAK_END'
}

export enum HandoverPriority {
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum HandoverStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  OVERDUE = 'OVERDUE'
}

export enum TaskPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  OVERDUE = 'OVERDUE'
}

export enum TimeOffType {
  VACATION = 'VACATION',
  SICK_LEAVE = 'SICK_LEAVE',
  PERSONAL = 'PERSONAL',
  MATERNITY = 'MATERNITY',
  PATERNITY = 'PATERNITY',
  UNPAID = 'UNPAID'
}

export enum TimeOffStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  CANCELLED = 'CANCELLED'
}

export enum MessageType {
  GENERAL = 'GENERAL',
  HANDOVER = 'HANDOVER',
  TASK_ASSIGNMENT = 'TASK_ASSIGNMENT',
  SCHEDULE_CHANGE = 'SCHEDULE_CHANGE',
  URGENT = 'URGENT'
}

export enum MessagePriority {
  LOW = 'LOW',
  NORMAL = 'NORMAL',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum MessageStatus {
  UNREAD = 'UNREAD',
  READ = 'READ',
  ARCHIVED = 'ARCHIVED'
}

export enum NotificationType {
  GENERAL = 'GENERAL',
  SCHEDULE_CHANGE = 'SCHEDULE_CHANGE',
  TASK_ASSIGNED = 'TASK_ASSIGNED',
  TIME_OFF_APPROVED = 'TIME_OFF_APPROVED',
  TIME_OFF_REJECTED = 'TIME_OFF_REJECTED',
  HANDOVER_REQUIRED = 'HANDOVER_REQUIRED',
  URGENT = 'URGENT'
}

export enum ComplianceType {
  LABOR_HOURS = 'LABOR_HOURS',
  BREAK_TIME = 'BREAK_TIME',
  OVERTIME = 'OVERTIME',
  CERTIFICATION = 'CERTIFICATION',
  SAFETY = 'SAFETY'
}

export enum ReportStatus {
  PENDING = 'PENDING',
  GENERATED = 'GENERATED',
  FAILED = 'FAILED'
}