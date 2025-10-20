import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { z } from 'zod'

const createPositionSchema = z.object({
  title: z.string().min(1, 'Position title is required'),
  description: z.string().optional(),
  departmentId: z.string().min(1, 'Department is required'),
  baseSalary: z.number().min(0, 'Base salary must be positive').optional(),
})

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const departmentId = searchParams.get('departmentId')

    const where = departmentId ? { departmentId } : {}

    const positions = await db.position.findMany({
      where,
      include: {
        department: true,
        _count: {
          select: {
            employees: true
          }
        }
      },
      orderBy: { title: 'asc' }
    })

    return NextResponse.json(positions)
  } catch (error) {
    console.error('Error fetching positions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch positions' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = createPositionSchema.parse(body)

    // Check if position title already exists in the same department
    const existingPosition = await db.position.findFirst({
      where: {
        title: validatedData.title,
        departmentId: validatedData.departmentId
      }
    })

    if (existingPosition) {
      return NextResponse.json(
        { error: 'Position with this title already exists in this department' },
        { status: 400 }
      )
    }

    const position = await db.position.create({
      data: validatedData,
      include: {
        department: true
      }
    })

    return NextResponse.json(position, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.errors },
        { status: 400 }
      )
    }

    console.error('Error creating position:', error)
    return NextResponse.json(
      { error: 'Failed to create position' },
      { status: 500 }
    )
  }
}