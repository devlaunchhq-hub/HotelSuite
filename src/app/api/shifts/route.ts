import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { z } from 'zod'

const createShiftSchema = z.object({
  departmentId: z.string().min(1, 'Department is required'),
  employeeId: z.string().optional(),
  date: z.string().min(1, 'Date is required'),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  breakTime: z.number().min(0, 'Break time must be positive').default(30),
  overtime: z.number().min(0, 'Overtime must be positive').default(0),
  notes: z.string().optional(),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const departmentId = searchParams.get('departmentId')
    const employeeId = searchParams.get('employeeId')
    const status = searchParams.get('status')

    const where: any = {}

    if (startDate && endDate) {
      where.date = {
        gte: new Date(startDate),
        lte: new Date(endDate)
      }
    }

    if (departmentId) {
      where.departmentId = departmentId
    }

    if (employeeId) {
      where.employeeId = employeeId
    }

    if (status) {
      where.status = status
    }

    const shifts = await db.shift.findMany({
      where,
      include: {
        department: true,
        employee: {
          include: {
            position: true,
            user: {
              select: { id: true, email: true, name: true }
            }
          }
        },
        tasks: {
          include: {
            assignedTo: {
              select: { id: true, firstName: true, lastName: true }
            }
          }
        },
        handovers: {
          include: {
            fromEmployee: {
              select: { id: true, firstName: true, lastName: true }
            },
            toEmployee: {
              select: { id: true, firstName: true, lastName: true }
            }
          }
        },
        timeClockEntries: {
          orderBy: { createdAt: 'desc' }
        }
      },
      orderBy: [
        { date: 'asc' },
        { startTime: 'asc' }
      ]
    })

    return NextResponse.json(shifts)
  } catch (error) {
    console.error('Error fetching shifts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch shifts' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createShiftSchema.parse(body)

    // Generate shift number
    const shiftCount = await db.shift.count()
    const shiftNumber = `SHF${String(shiftCount + 1).padStart(4, '0')}`

    // Check for scheduling conflicts
    if (validatedData.employeeId) {
      const conflictingShift = await db.shift.findFirst({
        where: {
          employeeId: validatedData.employeeId,
          date: new Date(validatedData.date),
          OR: [
            {
              AND: [
                { startTime: { lte: validatedData.startTime } },
                { endTime: { gt: validatedData.startTime } }
              ]
            },
            {
              AND: [
                { startTime: { lt: validatedData.endTime } },
                { endTime: { gte: validatedData.endTime } }
              ]
            },
            {
              AND: [
                { startTime: { gte: validatedData.startTime } },
                { endTime: { lte: validatedData.endTime } }
              ]
            }
          ],
          NOT: {
            status: 'CANCELLED'
          }
        }
      })

      if (conflictingShift) {
        return NextResponse.json(
          { error: 'Scheduling conflict: Employee already has a shift during this time' },
          { status: 400 }
        )
      }
    }

    const shift = await db.shift.create({
      data: {
        ...validatedData,
        shiftNumber,
        date: new Date(validatedData.date),
      },
      include: {
        department: true,
        employee: {
          include: {
            position: true,
            user: {
              select: { id: true, email: true, name: true }
            }
          }
        }
      }
    })

    return NextResponse.json(shift, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating shift:', error)
    return NextResponse.json(
      { error: 'Failed to create shift' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Shift ID is required' },
        { status: 400 }
      )
    }

    // Check for scheduling conflicts (excluding current shift)
    if (updateData.employeeId && updateData.date && updateData.startTime && updateData.endTime) {
      const conflictingShift = await db.shift.findFirst({
        where: {
          employeeId: updateData.employeeId,
          date: new Date(updateData.date),
          OR: [
            {
              AND: [
                { startTime: { lte: updateData.startTime } },
                { endTime: { gt: updateData.startTime } }
              ]
            },
            {
              AND: [
                { startTime: { lt: updateData.endTime } },
                { endTime: { gte: updateData.endTime } }
              ]
            },
            {
              AND: [
                { startTime: { gte: updateData.startTime } },
                { endTime: { lte: updateData.endTime } }
              ]
            }
          ],
          NOT: {
            OR: [
              { id: id },
              { status: 'CANCELLED' }
            ]
          }
        }
      })

      if (conflictingShift) {
        return NextResponse.json(
          { error: 'Scheduling conflict: Employee already has a shift during this time' },
          { status: 400 }
        )
      }
    }

    const shift = await db.shift.update({
      where: { id },
      data: {
        ...updateData,
        date: updateData.date ? new Date(updateData.date) : undefined,
      },
      include: {
        department: true,
        employee: {
          include: {
            position: true,
            user: {
              select: { id: true, email: true, name: true }
            }
          }
        }
      }
    })

    return NextResponse.json(shift)
  } catch (error) {
    console.error('Error updating shift:', error)
    return NextResponse.json(
      { error: 'Failed to update shift' },
      { status: 500 }
    )
  }
}