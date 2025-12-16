import { OrgChart } from "@/components/orgchart/OrgChart"

async function getOrgChartData() {
  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000'
    const res = await fetch(`${baseUrl}/api/orgchart`, {
      cache: 'no-store',
    })

    if (!res.ok) {
      throw new Error('Failed to fetch orgchart data')
    }

    return res.json()
  } catch (error) {
    console.error('Error fetching orgchart:', error)
    return { people: [], teams: [] }
  }
}

export default async function Home() {
  const data = await getOrgChartData()

  return (
    <div className="h-full w-full bg-gray-50">
      <OrgChart people={data.people} />
    </div>
  )
}
