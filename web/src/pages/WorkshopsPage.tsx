import { useState } from 'react'

interface Workshop {
  id: number
  name: string
  photoUrl?: string
  description?: string
}

interface WorkshopEvaluation {
  workshopId: number
  status: 'A' | 'VA' | 'NA' | 'NE' | 'ABS'
}

interface Student {
  id: number
  firstName: string
  lastName: string
}

const statusColors = {
  A: { bg: 'bg-green-100', text: 'text-green-800', label: 'Acquis', color: '#22C55E' },
  VA: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'En voie', color: '#EAB308' },
  NA: { bg: 'bg-red-100', text: 'text-red-800', label: 'Non acquis', color: '#EF4444' },
  NE: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Non évalué', color: '#9CA3AF' },
  ABS: { bg: 'bg-white', text: 'text-gray-800', label: 'Absent', color: '#F5F5F5' },
}

const statusOrder: Array<'A' | 'VA' | 'NA' | 'NE' | 'ABS'> = ['A', 'VA', 'NA', 'NE', 'ABS']

export default function WorkshopsPage() {
  const [workshops, setWorkshops] = useState<Workshop[]>([
    { id: 1, name: 'Atelier Lecture', description: 'Atelier de lecture autonome' },
    { id: 2, name: 'Atelier Mathématiques', description: 'Jeux mathématiques' },
    { id: 3, name: 'Atelier Créatif', description: 'Arts et créativité' },
  ])
  const [selectedWorkshop, setSelectedWorkshop] = useState<number | null>(null)
  const [evaluations, setEvaluations] = useState<WorkshopEvaluation[]>([])
  const [showNewWorkshop, setShowNewWorkshop] = useState(false)
  const [newWorkshopName, setNewWorkshopName] = useState('')

  const students: Student[] = [
    { id: 1, firstName: 'Alice', lastName: 'Dupont' },
    { id: 2, firstName: 'Bob', lastName: 'Martin' },
    { id: 3, firstName: 'Charlie', lastName: 'Bernard' },
    { id: 4, firstName: 'Diana', lastName: 'Leclerc' },
  ]

  const handleSelectWorkshop = (workshopId: number) => {
    setSelectedWorkshop(workshopId)
    setEvaluations(students.map(s => ({ workshopId, status: 'A' as const })))
  }

  const handleStatusChange = (status: 'A' | 'VA' | 'NA' | 'NE' | 'ABS') => {
    setEvaluations(prev =>
      prev.map((e, idx) => (idx === 0 ? { ...e, status } : e))
    )
  }

  const handleAddWorkshop = () => {
    if (newWorkshopName.trim()) {
      setWorkshops([
        ...workshops,
        { id: Math.max(...workshops.map(w => w.id), 0) + 1, name: newWorkshopName },
      ])
      setNewWorkshopName('')
      setShowNewWorkshop(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Plan de travail autonomie</h1>
          <button
            onClick={() => setShowNewWorkshop(true)}
            className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
          >
            + Nouvel atelier
          </button>
        </div>

        {/* New Workshop Modal */}
        {showNewWorkshop && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Créer un nouvel atelier</h2>
              <input
                type="text"
                value={newWorkshopName}
                onChange={(e) => setNewWorkshopName(e.target.value)}
                placeholder="Nom de l'atelier"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg mb-4 focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setShowNewWorkshop(false)
                    setNewWorkshopName('')
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
                <button
                  onClick={handleAddWorkshop}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Créer
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Workshops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {workshops.map(workshop => (
            <div
              key={workshop.id}
              onClick={() => handleSelectWorkshop(workshop.id)}
              className={`bg-white rounded-lg shadow p-6 cursor-pointer transition transform hover:scale-105 ${
                selectedWorkshop === workshop.id ? 'ring-2 ring-green-500' : ''
              }`}
            >
              <div className="w-full h-40 bg-gray-200 rounded-lg mb-4 flex items-center justify-center">
                {workshop.photoUrl ? (
                  <img src={workshop.photoUrl} alt={workshop.name} className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <svg
                    className="w-12 h-12 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                )}
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{workshop.name}</h3>
              {workshop.description && (
                <p className="text-gray-600 text-sm mt-2">{workshop.description}</p>
              )}
            </div>
          ))}
        </div>

        {/* Evaluation Grid */}
        {selectedWorkshop && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Évaluation : {workshops.find(w => w.id === selectedWorkshop)?.name}
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                      Élève
                    </th>
                    {statusOrder.map(status => (
                      <th
                        key={status}
                        className={`px-4 py-3 text-center text-sm font-semibold ${
                          statusColors[status].text
                        }`}
                      >
                        {statusColors[status].label}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {students.map((student, idx) => {
                    const evaluation = evaluations[idx]
                    return (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {student.firstName} {student.lastName}
                        </td>
                        {statusOrder.map(status => (
                          <td key={status} className="px-4 py-4 text-center">
                            <button
                              onClick={() => handleStatusChange(status)}
                              className={`w-8 h-8 rounded-full transition ${
                                evaluation?.status === status
                                  ? `ring-2 ring-offset-2 ring-green-500`
                                  : 'bg-gray-100 hover:bg-gray-200'
                              }`}
                              style={{
                                backgroundColor:
                                  evaluation?.status === status
                                    ? statusColors[status].color
                                    : 'transparent',
                              }}
                            />
                          </td>
                        ))}
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-6 border-t border-gray-200 flex justify-end gap-4">
              <button
                onClick={() => setSelectedWorkshop(null)}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={() => alert('Évaluations sauvegardées !')}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Enregistrer
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
