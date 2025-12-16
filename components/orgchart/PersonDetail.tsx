"use client"

import { X, Mail, Phone, Linkedin, User, Users } from "lucide-react"

type PersonDetailProps = {
  person: {
    id: string
    firstName: string
    lastName: string
    jobTitle: string
    email: string
    phone: string | null
    linkedinUrl: string | null
    photoUrl: string | null
    team: { name: string; color: string | null } | null
    manager?: {
      id: string
      firstName: string
      lastName: string
      jobTitle: string
    } | null
    reports?: Array<{
      id: string
      firstName: string
      lastName: string
      jobTitle: string
    }>
  }
  onClose: () => void
}

export function PersonDetail({ person, onClose }: PersonDetailProps) {
  const teamColor = person.team?.color || "#6b7280"

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-start justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Detail osoby</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Profile */}
          <div className="flex items-start gap-4">
            <div
              className="w-20 h-20 rounded-full flex-shrink-0 bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-2xl"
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

            <div className="flex-1">
              <h3 className="text-xl font-semibold text-gray-900">
                {person.firstName} {person.lastName}
              </h3>
              <p className="text-gray-600 mt-1">{person.jobTitle}</p>
              {person.team && (
                <span
                  className="inline-block px-3 py-1 rounded-full text-sm font-medium mt-2"
                  style={{
                    backgroundColor: `${teamColor}20`,
                    color: teamColor,
                  }}
                >
                  {person.team.name}
                </span>
              )}
            </div>
          </div>

          {/* Contact info */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <User size={18} />
              Kontaktní údaje
            </h4>

            <div className="space-y-2">
              <a
                href={`mailto:${person.email}`}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Mail size={18} className="text-gray-500" />
                <span className="text-sm text-gray-700">{person.email}</span>
              </a>

              {person.phone && (
                <a
                  href={`tel:${person.phone}`}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Phone size={18} className="text-gray-500" />
                  <span className="text-sm text-gray-700">{person.phone}</span>
                </a>
              )}

              {person.linkedinUrl && (
                <a
                  href={person.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <Linkedin size={18} className="text-blue-600" />
                  <span className="text-sm text-gray-700">
                    LinkedIn profil
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Hierarchy */}
          <div className="space-y-3">
            <h4 className="font-semibold text-gray-900 flex items-center gap-2">
              <Users size={18} />
              Hierarchie
            </h4>

            {person.manager && (
              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-600">
                  Přímý nadřízený
                </div>
                <div className="p-3 rounded-lg bg-gray-50">
                  <div className="font-medium text-gray-900">
                    {person.manager.firstName} {person.manager.lastName}
                  </div>
                  <div className="text-sm text-gray-600">
                    {person.manager.jobTitle}
                  </div>
                </div>
              </div>
            )}

            {person.reports && person.reports.length > 0 && (
              <div className="space-y-2">
                <div className="text-sm font-medium text-gray-600">
                  Přímí podřízení ({person.reports.length})
                </div>
                <div className="space-y-2">
                  {person.reports.map((report) => (
                    <div
                      key={report.id}
                      className="p-3 rounded-lg bg-gray-50"
                    >
                      <div className="font-medium text-gray-900">
                        {report.firstName} {report.lastName}
                      </div>
                      <div className="text-sm text-gray-600">
                        {report.jobTitle}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {!person.manager && (!person.reports || person.reports.length === 0) && (
              <p className="text-sm text-gray-500 italic">
                Žádné hierarchické vztahy
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
