"use client"

import { useCallback, useMemo, useState } from "react"
import {
  ReactFlow,
  Node,
  Edge,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  MarkerType,
  Panel,
} from "@xyflow/react"
import "@xyflow/react/dist/style.css"
import { PersonNode } from "./PersonNode"
import { PersonDetail } from "./PersonDetail"

type Person = {
  id: string
  firstName: string
  lastName: string
  jobTitle: string
  email: string
  photoUrl: string | null
  linkedinUrl: string | null
  phone: string | null
  team: { id: string; name: string; color: string | null } | null
  managerId: string | null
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

const nodeTypes = {
  person: PersonNode,
}

interface OrgChartProps {
  people: Person[]
}

export function OrgChart({ people }: OrgChartProps) {
  const [selectedPerson, setSelectedPerson] = useState<Person | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [highlightedNodes, setHighlightedNodes] = useState<Set<string>>(new Set())

  // Build hierarchy and create nodes/edges
  const { nodes: initialNodes, edges: initialEdges } = useMemo(() => {
    const nodes: Node[] = []
    const edges: Edge[] = []
    const levels: Map<string, number> = new Map()

    // Find root nodes (no manager)
    const roots = people.filter((p) => !p.managerId)

    // Calculate levels (depth in hierarchy)
    const calculateLevel = (personId: string, visited = new Set<string>()): number => {
      if (visited.has(personId)) return 0 // Prevent infinite loop
      if (levels.has(personId)) return levels.get(personId)!

      const person = people.find((p) => p.id === personId)
      if (!person || !person.managerId) {
        levels.set(personId, 0)
        return 0
      }

      visited.add(personId)
      const level = calculateLevel(person.managerId, visited) + 1
      levels.set(personId, level)
      return level
    }

    people.forEach((p) => calculateLevel(p.id))

    // Group by level for layout
    const byLevel: Map<number, Person[]> = new Map()
    people.forEach((p) => {
      const level = levels.get(p.id) || 0
      if (!byLevel.has(level)) byLevel.set(level, [])
      byLevel.get(level)!.push(p)
    })

    // Create nodes with hierarchical layout
    const maxLevel = Math.max(...Array.from(levels.values()), 0)
    const verticalSpacing = 180
    const baseHorizontalSpacing = 280

    byLevel.forEach((peopleAtLevel, level) => {
      const horizontalSpacing = baseHorizontalSpacing / Math.max(1, level * 0.3)
      const width = peopleAtLevel.length * horizontalSpacing

      peopleAtLevel.forEach((person, index) => {
        const x = (index - (peopleAtLevel.length - 1) / 2) * horizontalSpacing
        const y = level * verticalSpacing

        nodes.push({
          id: person.id,
          type: "person",
          position: { x, y },
          data: {
            person,
            onSelect: () => setSelectedPerson(person),
          },
        })

        // Create edge to manager
        if (person.managerId) {
          edges.push({
            id: `${person.managerId}-${person.id}`,
            source: person.managerId,
            target: person.id,
            type: "smoothstep",
            animated: false,
            markerEnd: {
              type: MarkerType.ArrowClosed,
              width: 20,
              height: 20,
            },
            style: {
              stroke: "#94a3b8",
              strokeWidth: 2,
            },
          })
        }
      })
    })

    return { nodes, edges }
  }, [people])

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)

  // Search functionality
  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query)

      if (!query.trim()) {
        setHighlightedNodes(new Set())
        setNodes((nds) =>
          nds.map((node) => ({
            ...node,
            style: {
              ...node.style,
              opacity: 1,
            },
          }))
        )
        return
      }

      const lowerQuery = query.toLowerCase()
      const matches = people.filter(
        (p) =>
          p.firstName.toLowerCase().includes(lowerQuery) ||
          p.lastName.toLowerCase().includes(lowerQuery) ||
          p.email.toLowerCase().includes(lowerQuery) ||
          p.jobTitle.toLowerCase().includes(lowerQuery)
      )

      const matchIds = new Set(matches.map((m) => m.id))
      setHighlightedNodes(matchIds)

      setNodes((nds) =>
        nds.map((node) => ({
          ...node,
          style: {
            ...node.style,
            opacity: matchIds.has(node.id) ? 1 : 0.3,
          },
        }))
      )

      // Center on first match
      if (matches.length > 0) {
        const firstMatch = matches[0]
        const node = nodes.find((n) => n.id === firstMatch.id)
        if (node) {
          // Trigger fit view on the matched node
          setNodes((nds) =>
            nds.map((n) =>
              n.id === firstMatch.id ? { ...n, selected: true } : { ...n, selected: false }
            )
          )
        }
      }
    },
    [people, nodes, setNodes]
  )

  return (
    <div className="h-full w-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.2}
        maxZoom={1.5}
        defaultViewport={{ x: 0, y: 0, zoom: 0.8 }}
        attributionPosition="bottom-left"
      >
        <Background color="#e2e8f0" gap={16} />
        <Controls />

        <Panel position="top-left" className="bg-white rounded-lg shadow-lg p-4 m-4">
          <div className="flex gap-2 items-center">
            <input
              type="search"
              placeholder="Hledat osobu..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 w-64"
            />
            {highlightedNodes.size > 0 && (
              <span className="text-sm text-gray-600">
                {highlightedNodes.size} {highlightedNodes.size === 1 ? "výsledek" : "výsledků"}
              </span>
            )}
          </div>
        </Panel>

        <Panel position="top-right" className="bg-white rounded-lg shadow-lg p-3 m-4">
          <div className="flex flex-col gap-2 text-sm">
            <div className="font-semibold text-gray-700">Legenda</div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-gray-600">Engineering</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-purple-500"></div>
              <span className="text-gray-600">Product</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-600">Sales</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500"></div>
              <span className="text-gray-600">Marketing</span>
            </div>
          </div>
        </Panel>
      </ReactFlow>

      {selectedPerson && (
        <PersonDetail
          person={selectedPerson}
          onClose={() => setSelectedPerson(null)}
        />
      )}
    </div>
  )
}
