// Hierarchy validation utilities

import { db } from "@/lib/db"

/**
 * Detects cycles in the person hierarchy
 * Returns true if setting this managerId would create a cycle
 */
export async function wouldCreateCycle(
  personId: string,
  newManagerId: string | null
): Promise<boolean> {
  if (!newManagerId) return false
  if (personId === newManagerId) return true

  // Traverse up the hierarchy from the new manager
  let currentId: string | null = newManagerId
  const visited = new Set<string>([personId])

  while (currentId) {
    if (visited.has(currentId)) {
      return true // Cycle detected
    }
    visited.add(currentId)

    const person = await db.person.findUnique({
      where: { id: currentId },
      select: { managerId: true },
    })

    currentId = person?.managerId || null
  }

  return false
}

/**
 * Validates team hierarchy for cycles
 */
export async function wouldCreateTeamCycle(
  teamId: string,
  newParentTeamId: string | null
): Promise<boolean> {
  if (!newParentTeamId) return false
  if (teamId === newParentTeamId) return true

  let currentId: string | null = newParentTeamId
  const visited = new Set<string>([teamId])

  while (currentId) {
    if (visited.has(currentId)) {
      return true
    }
    visited.add(currentId)

    const team = await db.team.findUnique({
      where: { id: currentId },
      select: { parentTeamId: true },
    })

    currentId = team?.parentTeamId || null
  }

  return false
}
