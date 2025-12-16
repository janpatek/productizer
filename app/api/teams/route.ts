// CRUD endpoints for teams

import { NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { db } from "@/lib/db"
import { wouldCreateTeamCycle } from "@/lib/hierarchy-validator"
import { z } from "zod"

const teamSchema = z.object({
  name: z.string().min(1),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional().nullable(),
  parentTeamId: z.string().optional().nullable(),
})

// GET /api/teams - List all teams
export async function GET() {
  try {
    const teams = await db.team.findMany({
      include: {
        parentTeam: {
          select: {
            id: true,
            name: true,
          },
        },
        _count: {
          select: {
            people: true,
            subTeams: true,
          },
        },
      },
      orderBy: {
        name: 'asc',
      },
    })

    return NextResponse.json(teams)
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch teams' },
      { status: 500 }
    )
  }
}

// POST /api/teams - Create new team (admin only)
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
    const data = teamSchema.parse(body)

    // Validate team hierarchy
    if (data.parentTeamId) {
      const cycle = await wouldCreateTeamCycle('new', data.parentTeamId)
      if (cycle) {
        return NextResponse.json(
          { error: 'Invalid parent team: would create circular hierarchy' },
          { status: 400 }
        )
      }
    }

    const team = await db.team.create({
      data: {
        ...data,
        color: data.color || null,
      },
      include: {
        parentTeam: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    })

    return NextResponse.json(team, { status: 201 })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      )
    }

    console.error('Error creating team:', error)
    return NextResponse.json(
      { error: 'Failed to create team' },
      { status: 500 }
    )
  }
}
