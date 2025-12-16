"use client"

import { useSession, signIn, signOut } from "next-auth/react"
import Link from "next/link"
import { Building2, LogOut, Settings, User } from "lucide-react"

export function Header() {
  const { data: session, status } = useSession()
  const isAdmin = session?.user?.role === "ADMIN"

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Building2 className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Orgchart</h1>
              <p className="text-xs text-gray-600">Firemní struktura</p>
            </div>
          </Link>

          <nav className="flex items-center gap-4">
            {status === "authenticated" ? (
              <>
                {isAdmin && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                  >
                    <Settings size={18} />
                    Admin
                  </Link>
                )}

                <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2">
                    {session.user.image ? (
                      <img
                        src={session.user.image}
                        alt={session.user.name || "User"}
                        className="w-8 h-8 rounded-full"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-semibold">
                        {session.user.name?.[0] || session.user.email?.[0] || "U"}
                      </div>
                    )}
                    <div className="text-sm">
                      <div className="font-medium text-gray-900">
                        {session.user.name || session.user.email}
                      </div>
                      <div className="text-xs text-gray-600">
                        {isAdmin ? "Administrátor" : "Návštěvník"}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => signOut()}
                    className="p-2 hover:bg-gray-200 rounded-lg transition-colors text-gray-600"
                    title="Odhlásit"
                  >
                    <LogOut size={18} />
                  </button>
                </div>
              </>
            ) : (
              <button
                onClick={() => signIn("google")}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-sm"
              >
                Přihlásit se
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}
