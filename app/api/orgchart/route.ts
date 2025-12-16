// GET /api/orgchart - Fetch full organization chart data

import { NextResponse } from "next/server"
import { db } from "@/lib/db"

export async function GET() {
  try {
    // Fetch all active people with their relationships
    const people = await db.person.findMany({
      where: { isActive: true },
      include: {
        team: true,
        manager: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            jobTitle: true,
          },
        },
        reports: {
          where: { isActive: true },
          select: {
            id: true,
            firstName: true,
            lastName: true,
            jobTitle: true,
          },
        },
      },
      orderBy: {
        createdAt: 'asc',
      },
    })

    // Fetch all teams
    const teams = await db.team.findMany({
      include: {
        parentTeam: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    })

    return NextResponse.json({
      people,
      teams,
    })
  } catch (error) {
    console.error('Error fetching orgchart:', error)
    return NextResponse.json(
      { error: 'Failed to fetch organization chart' },
      { status: 500 }
    )
  }
}
