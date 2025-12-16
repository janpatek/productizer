"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Plus, Edit, Trash2 } from "lucide-react"

type Team = {
  id: string
  name: string
  color: string | null
  parentTeam: { id: string; name: string } | null
  _count: {
    people: number
    subTeams: number
  }
}

export default function TeamsPage() {
  const { data: session } = useSession()
  const router = useRouter()
  const [teams, setTeams] = useState<Team[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (session?.user?.role !== "ADMIN") {
      router.push("/")
      return
    }
    fetchTeams()
  }, [session])

  async function fetchTeams() {
    try {
      const res = await fetch("/api/teams")
      const data = await res.json()
      setTeams(data)
    } catch (error) {
      console.error("Failed to fetch teams:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-gray-600">Načítání...</div>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Správa týmů</h1>
          <p className="text-gray-600 mt-1">
            Celkem {teams.length} {teams.length === 1 ? "tým" : teams.length < 5 ? "týmy" : "týmů"}
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus size={20} />
          Přidat tým
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teams.map((team) => (
          <div
            key={team.id}
            className="bg-white rounded-lg shadow-md border-2 hover:shadow-lg transition-shadow p-6"
            style={{ borderColor: team.color || "#d1d5db" }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg"
                  style={{ backgroundColor: team.color || "#6b7280" }}
                >
                  {team.name[0]}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{team.name}</h3>
                  {team.parentTeam && (
                    <p className="text-xs text-gray-500">Pod: {team.parentTeam.name}</p>
                  )}
                </div>
              </div>
              <div className="flex gap-1">
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <Edit size={16} className="text-gray-600" />
                </button>
                <button className="p-2 hover:bg-red-50 rounded transition-colors">
                  <Trash2 size={16} className="text-red-600" />
                </button>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Počet osob:</span>
                <span className="font-semibold">{team._count.people}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Podtýmy:</span>
                <span className="font-semibold">{team._count.subTeams}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {teams.length === 0 && (
        <div className="text-center py-12 text-gray-500 bg-white rounded-lg">
          Zatím nebyly vytvořeny žádné týmy
        </div>
      )}
    </div>
  )
}
