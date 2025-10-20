import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { z } from 'zod'

const autoGenerateSchema = z.object({
  departmentId: z.string().min(1, 'Department is required'),
  startDate: z.string().min(1, 'Start date is required'),
  endDate: z.string().min(1, 'End date is required'),
  shiftTemplate: z.object({
    morning: z.object({
      startTime: z.string(),
      endTime: z.string(),
      requiredStaff: z.number().min(1)
    }).optional(),
    afternoon: z.object({
      startTime: z.string(),
      endTime: z.string(),
      requiredStaff: z.number().min(1)
    }).optional(),
    evening: z.object({
      startTime: z.string(),
      endTime: z.string(),
      requiredStaff: z.number().min(1)
    }).optional(),
    night: z.object({
      startTime: z.string(),
      endTime: z.string(),
      requiredStaff: z.number().min(1)
    }).optional()
  }),
  considerPreferences: z.boolean().default(true),
  avoidOvertime: z.boolean().default(true),
  maxHoursPerWeek: z.number().min(0).default(40),
  prioritizeFairDistribution: z.boolean().default(true)
})

interface EmployeeWithAvailability {
  id: string
  firstName: string
  lastName: string
  departmentId: string
  hourlyRate: number
  maxHours: number
  availability: Array<{
    dayOfWeek: number
    startTime: string
    endTime: string
  }>
  currentWeekHours: number
  skills: Array<{
    skill: {
      name: string
      category: string
    }
    level: string
  }>
}

interface ShiftRequirement {
  startTime: string
  endTime: string
  requiredStaff: number
  dayOfWeek: number
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = autoGenerateSchema.parse(body)

    const { departmentId, startDate, endDate, shiftTemplate, ...options } = validatedData

    // Get all employees in the department
    const employees = await db.employee.findMany({
      where: {
        departmentId,
        status: 'ACTIVE'
      },
      include: {
        availability: true,
        skills: {
          include: {
            skill: true
          }
        },
        _count: {
          select: {
            shifts: true
          }
        }
      }
    })

    // Calculate current week hours for each employee
    const startOfWeek = new Date(startDate)
    const endOfWeek = new Date(endDate)
    
    const employeesWithHours: EmployeeWithAvailability[] = await Promise.all(
      employees.map(async (employee) => {
        const existingShifts = await db.shift.findMany({
          where: {
            employeeId: employee.id,
            date: {
              gte: startOfWeek,
              lte: endOfWeek
            },
            NOT: {
              status: 'CANCELLED'
            }
          }
        })

        const totalHours = existingShifts.reduce((total, shift) => {
          const start = new Date(`2000-01-01T${shift.startTime}`)
          const end = new Date(`2000-01-01T${shift.endTime}`)
          const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60)
          return total + hours
        }, 0)

        return {
          ...employee,
          currentWeekHours: totalHours
        }
      })
    )

    // Generate shift requirements for each day
    const shiftRequirements: ShiftRequirement[] = []
    const currentDate = new Date(startDate)
    
    while (currentDate <= new Date(endDate)) {
      const dayOfWeek = currentDate.getDay()
      
      if (shiftTemplate.morning) {
        shiftRequirements.push({
          ...shiftTemplate.morning,
          dayOfWeek
        })
      }
      
      if (shiftTemplate.afternoon) {
        shiftRequirements.push({
          ...shiftTemplate.afternoon,
          dayOfWeek
        })
      }
      
      if (shiftTemplate.evening) {
        shiftRequirements.push({
          ...shiftTemplate.evening,
          dayOfWeek
        })
      }
      
      if (shiftTemplate.night) {
        shiftRequirements.push({
          ...shiftTemplate.night,
          dayOfWeek
        })
      }
      
      currentDate.setDate(currentDate.getDate() + 1)
    }

    // Generate shifts
    const generatedShifts = []
    const shiftCount = await db.shift.count()

    for (const requirement of shiftRequirements) {
      // Find available employees for this shift
      const availableEmployees = employeesWithHours.filter(employee => {
        // Check availability
        const availability = employee.availability.find(
          avail => avail.dayOfWeek === requirement.dayOfWeek
        )

        if (!availability) return false

        // Check if shift time falls within availability
        const shiftStart = new Date(`2000-01-01T${requirement.startTime}`)
        const shiftEnd = new Date(`2000-01-01T${requirement.endTime}`)
        const availStart = new Date(`2000-01-01T${availability.startTime}`)
        const availEnd = new Date(`2000-01-01T${availability.endTime}`)

        const isWithinAvailability = shiftStart >= availStart && shiftEnd <= availEnd

        // Check overtime constraints
        const shiftHours = (shiftEnd.getTime() - shiftStart.getTime()) / (1000 * 60 * 60)
        const wouldExceedMaxHours = options.avoidOvertime && 
          (employee.currentWeekHours + shiftHours > options.maxHoursPerWeek)

        return isWithinAvailability && !wouldExceedMaxHours
      })

      // Sort employees by fairness (least hours first) if prioritizing fair distribution
      const sortedEmployees = options.prioritizeFairDistribution
        ? availableEmployees.sort((a, b) => a.currentWeekHours - b.currentWeekHours)
        : availableEmployees

      // Assign employees to shifts
      const assignedEmployees = sortedEmployees.slice(0, requirement.requiredStaff)

      for (const employee of assignedEmployees) {
        const shiftNumber = `SHF${String(shiftCount + generatedShifts.length + 1).padStart(4, '0')}`
        
        const shift = await db.shift.create({
          data: {
            shiftNumber,
            departmentId,
            employeeId: employee.id,
            date: new Date(startDate), // This should be adjusted per day
            startTime: requirement.startTime,
            endTime: requirement.endTime,
            status: 'SCHEDULED'
          }
        })

        generatedShifts.push(shift)

        // Update employee's current hours
        const shiftHours = (new Date(`2000-01-01T${requirement.endTime}`).getTime() - 
                          new Date(`2000-01-01T${requirement.startTime}`).getTime()) / (1000 * 60 * 60)
        employee.currentWeekHours += shiftHours
      }
    }

    return NextResponse.json({
      message: 'Schedule generated successfully',
      shifts: generatedShifts,
      summary: {
        totalShifts: generatedShifts.length,
        employeesAssigned: [...new Set(generatedShifts.map(s => s.employeeId))].length,
        dateRange: { startDate, endDate }
      }
    })

  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error generating schedule:', error)
    return NextResponse.json(
      { error: 'Failed to generate schedule' },
      { status: 500 }
    )
  }
}