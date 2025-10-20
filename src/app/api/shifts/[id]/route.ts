import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const shift = await db.shift.findUnique({
      where: { id: params.id },
      include: {
        department: true,
        employee: {
          include: {
            position: true,
            user: {
              select: { id: true, email: true, name: true }
            },
            availability: true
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
      }
    })

    if (!shift) {
      return NextResponse.json(
        { error: 'Shift not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(shift)
  } catch (error) {
    console.error('Error fetching shift:', error)
    return NextResponse.json(
      { error: 'Failed to fetch shift' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json()
    
    const existingShift = await db.shift.findUnique({
      where: { id: params.id }
    })

    if (!existingShift) {
      return NextResponse.json(
        { error: 'Shift not found' },
        { status: 404 }
      )
    }

    // Check for scheduling conflicts (excluding current shift)
    if (body.employeeId && body.date && body.startTime && body.endTime) {
      const conflictingShift = await db.shift.findFirst({
        where: {
          employeeId: body.employeeId,
          date: new Date(body.date),
          OR: [
            {
              AND: [
                { startTime: { lte: body.startTime } },
                { endTime: { gt: body.startTime } }
              ]
            },
            {
              AND: [
                { startTime: { lt: body.endTime } },
                { endTime: { gte: body.endTime } }
              ]
            },
            {
              AND: [
                { startTime: { gte: body.startTime } },
                { endTime: { lte: body.endTime } }
              ]
            }
          ],
          NOT: {
            OR: [
              { id: params.id },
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
      where: { id: params.id },
      data: {
        ...body,
        date: body.date ? new Date(body.date) : undefined,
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

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const existingShift = await db.shift.findUnique({
      where: { id: params.id }
    })

    if (!existingShift) {
      return NextResponse.json(
        { error: 'Shift not found' },
        { status: 404 }
      )
    }

    await db.shift.delete({
      where: { id: params.id }
    })

    return NextResponse.json({ message: 'Shift deleted successfully' })
  } catch (error) {
    console.error('Error deleting shift:', error)
    return NextResponse.json(
      { error: 'Failed to delete shift' },
      { status: 500 }
    )
  }
}