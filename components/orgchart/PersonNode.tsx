"use client"

import { memo } from "react"
import { Handle, Position } from "@xyflow/react"
import { Mail, Linkedin } from "lucide-react"

type PersonNodeData = {
  person: {
    id: string
    firstName: string
    lastName: string
    jobTitle: string
    email: string
    photoUrl: string | null
    linkedinUrl: string | null
    team: { name: string; color: string | null } | null
  }
  onSelect: () => void
}

export const PersonNode = memo(({ data }: { data: PersonNodeData }) => {
  const { person, onSelect } = data
  const teamColor = person.team?.color || "#6b7280"

  return (
    <div
      onClick={onSelect}
      className="bg-white rounded-lg shadow-lg border-2 hover:shadow-xl transition-all cursor-pointer min-w-[240px]"
      style={{
        borderColor: teamColor,
      }}
    >
      <Handle type="target" position={Position.Top} className="!bg-gray-400" />

      <div className="p-4">
        <div className="flex items-center gap-3">
          <div
            className="w-14 h-14 rounded-full flex-shrink-0 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg"
            style={{
              backgroundImage: person.photoUrl
                ? `url(${person.photoUrl})`
                : undefined,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {!person.photoUrl &&
              `${person.firstName[0]}${person.lastName[0]}`}
          </div>

          <div className="flex-1 min-w-0">
            <div className="font-semibold text-gray-900 text-sm truncate">
              {person.firstName} {person.lastName}
            </div>
            <div className="text-xs text-gray-600 truncate">
              {person.jobTitle}
            </div>
            {person.team && (
              <div
                className="text-xs px-2 py-0.5 rounded-full inline-block mt-1"
                style={{
                  backgroundColor: `${teamColor}20`,
                  color: teamColor,
                }}
              >
                {person.team.name}
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 mt-3">
          <a
            href={`mailto:${person.email}`}
            onClick={(e) => e.stopPropagation()}
            className="p-1.5 rounded hover:bg-gray-100 text-gray-600"
            title={person.email}
          >
            <Mail size={14} />
          </a>
          {person.linkedinUrl && (
            <a
              href={person.linkedinUrl}
              onClick={(e) => e.stopPropagation()}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded hover:bg-gray-100 text-blue-600"
              title="LinkedIn"
            >
              <Linkedin size={14} />
            </a>
          )}
        </div>
      </div>

      <Handle type="source" position={Position.Bottom} className="!bg-gray-400" />
    </div>
  )
})

PersonNode.displayName = "PersonNode"
