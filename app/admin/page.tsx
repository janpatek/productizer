import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Users, Building2, Shield } from "lucide-react"

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions)

  if (!session || session.user.role !== "ADMIN") {
    redirect("/")
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Správa firemní struktury</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          href="/admin/people"
          className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Users className="text-blue-600" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Správa osob</h2>
              <p className="text-sm text-gray-600">Přidávat, upravovat a mazat osoby</p>
            </div>
          </div>
        </Link>

        <Link
          href="/admin/teams"
          className="block p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Building2 className="text-purple-600" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Správa týmů</h2>
              <p className="text-sm text-gray-600">Spravovat týmy a divize</p>
            </div>
          </div>
        </Link>

        <div className="p-6 bg-white rounded-lg shadow-md border border-gray-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Shield className="text-green-600" size={24} />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">Přístupová práva</h2>
              <p className="text-sm text-gray-600">Role: {session.user.role}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">💡 Nápověda</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Klikněte na "Správa osob" pro přidání nebo úpravu zaměstnanců</li>
          <li>• Použijte "Správa týmů" pro organizaci divizí a oddělení</li>
          <li>• Změny se okamžitě projeví v orgchartu</li>
          <li>• Aplikace automaticky detekuje cykly v hierarchii</li>
        </ul>
      </div>
    </div>
  )
}
