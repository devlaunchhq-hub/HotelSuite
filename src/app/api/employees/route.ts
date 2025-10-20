import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { z } from 'zod'

const createEmployeeSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  positionId: z.string().min(1, 'Position is required'),
  departmentId: z.string().min(1, 'Department is required'),
  hourlyRate: z.number().min(0, 'Hourly rate must be positive'),
  maxHours: z.number().min(0, 'Max hours must be positive').default(40),
  userId: z.string().optional(),
})

const updateEmployeeSchema = createEmployeeSchema.partial()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search') || ''
    const departmentId = searchParams.get('departmentId')
    const status = searchParams.get('status')

    const skip = (page - 1) * limit

    const where: any = {}

    if (search) {
      where.OR = [
        { firstName: { contains: search, mode: 'insensitive' } },
        { lastName: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
        { employeeId: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (departmentId) {
      where.departmentId = departmentId
    }

    if (status) {
      where.status = status
    }

    const [employees, total] = await Promise.all([
      db.employee.findMany({
        where,
        include: {
          department: true,
          position: true,
          user: {
            select: { id: true, email: true, name: true, role: true }
          },
          skills: {
            include: {
              skill: true
            }
          },
          _count: {
            select: {
              shifts: true,
              tasks: true,
              timeOffRequests: true
            }
          }
        },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      db.employee.count({ where })
    ])

    return NextResponse.json({
      employees,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
  } catch (error) {
    console.error('Error fetching employees:', error)
    return NextResponse.json(
      { error: 'Failed to fetch employees' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createEmployeeSchema.parse(body)

    // Check if email already exists
    const existingEmployee = await db.employee.findUnique({
      where: { email: validatedData.email }
    })

    if (existingEmployee) {
      return NextResponse.json(
        { error: 'Employee with this email already exists' },
        { status: 400 }
      )
    }

    // Generate employee ID
    const employeeCount = await db.employee.count()
    const employeeId = `EMP${String(employeeCount + 1).padStart(4, '0')}`

    const employee = await db.employee.create({
      data: {
        ...validatedData,
        employeeId,
        hireDate: new Date(),
      },
      include: {
        department: true,
        position: true,
        user: {
          select: { id: true, email: true, name: true, role: true }
        },
        skills: {
          include: {
            skill: true
          }
        }
      }
    })

    return NextResponse.json(employee, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating employee:', error)
    return NextResponse.json(
      { error: 'Failed to create employee' },
      { status: 500 }
    )
  }
}