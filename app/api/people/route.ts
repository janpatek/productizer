// CRUD endpoints for people

import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"
import { wouldCreateCycle } from "@/lib/hierarchy-validator"
import { z } from "zod"

const personSchema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  jobTitle: z.string().min(1),
  phone: z.string().optional().nullable(),
  linkedinUrl: z.string().url().optional().nullable().or(z.literal("")),
  photoUrl: z.string().url().optional().nullable().or(z.literal("")),
  teamId: z.string().optional().nullable(),
  managerId: z.string().optional().nullable(),
  isActive: z.boolean().optional(),
})

// GET /api/people - List all people
export async function GET() {
  try {
    const people = await db.person.findMany({
      include: {
        team: true,
        manager: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: {
        lastName: 'asc',
      },
    })

    return NextResponse.json(people)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch people' },
      { status: 500 }
    )
  }
}

// POST /api/people - Create new person (admin only)
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const data = personSchema.parse(body)

    // Validate hierarchy
    if (data.managerId) {
      const cycle = await wouldCreateCycle('new', data.managerId)
      if (cycle) {
        return NextResponse.json(
          { error: 'Invalid manager: would create circular hierarchy' },
          { status: 400 }
        )
      }
    }

    // Check if email already exists
    const existing = await db.person.findUnique({
      where: { email: data.email },
    })

    if (existing) {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 400 }
      )
    }

    const person = await db.person.create({
      data: {
        ...data,
        linkedinUrl: data.linkedinUrl || null,
        photoUrl: data.photoUrl || null,
      },
      include: {
        team: true,
        manager: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    })

    return NextResponse.json(person, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }

    console.error('Error creating person:', error)
    return NextResponse.json(
      { error: 'Failed to create person' },
      { status: 500 }
    )
  }
}
