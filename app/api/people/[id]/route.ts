// Single person endpoints

import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"
import { wouldCreateCycle } from "@/lib/hierarchy-validator"
import { z } from "zod"

const personUpdateSchema = z.object({
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  email: z.string().email().optional(),
  jobTitle: z.string().min(1).optional(),
  phone: z.string().optional().nullable(),
  linkedinUrl: z.string().url().optional().nullable().or(z.literal("")),
  photoUrl: z.string().url().optional().nullable().or(z.literal("")),
  teamId: z.string().optional().nullable(),
  managerId: z.string().optional().nullable(),
  isActive: z.boolean().optional(),
})

// GET /api/people/[id] - Get single person
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const person = await db.person.findUnique({
      where: { id },
      include: {
        team: true,
        manager: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            jobTitle: true,
            photoUrl: true,
          },
        },
        reports: {
          where: { isActive: true },
          select: {
            id: true,
            firstName: true,
            lastName: true,
            jobTitle: true,
            photoUrl: true,
          },
          orderBy: {
            lastName: 'asc',
          },
        },
      },
    })

    if (!person) {
      return NextResponse.json(
        { error: 'Person not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(person)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch person' },
      { status: 500 }
    )
  }
}

// PUT /api/people/[id] - Update person (admin only)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const { id } = await params
    const body = await request.json()
    const data = personUpdateSchema.parse(body)

    // Check if person exists
    const existing = await db.person.findUnique({
      where: { id },
    })

    if (!existing) {
      return NextResponse.json(
        { error: 'Person not found' },
        { status: 404 }
      )
    }

    // Validate hierarchy if manager is being changed
    if (data.managerId !== undefined) {
      const cycle = await wouldCreateCycle(id, data.managerId)
      if (cycle) {
        return NextResponse.json(
          { error: 'Invalid manager: would create circular hierarchy' },
          { status: 400 }
        )
      }
    }

    // Check email uniqueness if being changed
    if (data.email && data.email !== existing.email) {
      const emailExists = await db.person.findUnique({
        where: { email: data.email },
      })

      if (emailExists) {
        return NextResponse.json(
          { error: 'Email already exists' },
          { status: 400 }
        )
      }
    }

    const person = await db.person.update({
      where: { id },
      data: {
        ...data,
        linkedinUrl: data.linkedinUrl === "" ? null : data.linkedinUrl,
        photoUrl: data.photoUrl === "" ? null : data.photoUrl,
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

    return NextResponse.json(person)
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }

    console.error('Error updating person:', error)
    return NextResponse.json(
      { error: 'Failed to update person' },
      { status: 500 }
    )
  }
}

// DELETE /api/people/[id] - Delete person (admin only)
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== 'ADMIN') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    const { id } = await params

    // Soft delete by setting isActive = false
    const person = await db.person.update({
      where: { id },
      data: { isActive: false },
    })

    return NextResponse.json(person)
  } catch (error) {
    console.error('Error deleting person:', error)
    return NextResponse.json(
      { error: 'Failed to delete person' },
      { status: 500 }
    )
  }
}
