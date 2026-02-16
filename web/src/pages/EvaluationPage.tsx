import { useState } from 'react'

interface Student {
  id: number
  firstName: string
  lastName: string
  registrationNumber: string
}

interface Evaluation {
  studentId: number
  status: 'A' | 'VA' | 'NA' | 'NE' | 'ABS'
}

const statusColors = {
  A: { bg: 'bg-green-100', text: 'text-green-800', label: 'Acquis' },
  VA: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'En voie' },
  NA: { bg: 'bg-red-100', text: 'text-red-800', label: 'Non acquis' },
  NE: { bg: 'bg-gray-100', text: 'text-gray-800', label: 'Non évalué' },
  ABS: { bg: 'bg-white', text: 'text-gray-800', label: 'Absent' },
}

const statusOrder: Array<'A' | 'VA' | 'NA' | 'NE' | 'ABS'> = ['A', 'VA', 'NA', 'NE', 'ABS']

export default function EvaluationPage() {
  const [domain, setDomain] = useState('')
  const [subject, setSubject] = useState('')
  const [objective, setObjective] = useState('')
  const [evaluations, setEvaluations] = useState<Evaluation[]>([])

  // Mock data
  const domains = ['Français', 'Mathématiques', 'Sciences', 'Histoire-Géo']
  const subjects: Record<string, string[]> = {
    Français: ['Lire', 'Écrire', 'Parler', 'Écouter'],
    Mathématiques: ['Nombres', 'Calcul', 'Géométrie', 'Mesure'],
    Sciences: ['Biologie', 'Physique', 'Chimie'],
    'Histoire-Géo': ['Histoire', 'Géographie', 'Citoyenneté'],
  }
  const objectives: Record<string, string[]> = {
    Lire: ['Obj 1.1', 'Obj 1.2', 'Obj 1.3'],
    Écrire: ['Obj 2.1', 'Obj 2.2', 'Obj 2.3'],
    Parler: ['Obj 3.1', 'Obj 3.2'],
    Écouter: ['Obj 4.1', 'Obj 4.2', 'Obj 4.3'],
  }
  const students: Student[] = [
    { id: 1, firstName: 'Alice', lastName: 'Dupont', registrationNumber: 'A001' },
    { id: 2, firstName: 'Bob', lastName: 'Martin', registrationNumber: 'A002' },
    { id: 3, firstName: 'Charlie', lastName: 'Bernard', registrationNumber: 'A003' },
    { id: 4, firstName: 'Diana', lastName: 'Leclerc', registrationNumber: 'A004' },
  ]

  const handleObjectiveSelect = (obj: string) => {
    setObjective(obj)
    // Initialize evaluations with all students set to 'A'
    setEvaluations(students.map(s => ({ studentId: s.id, status: 'A' as const })))
  }

  const handleStatusChange = (studentId: number, status: 'A' | 'VA' | 'NA' | 'NE' | 'ABS') => {
    setEvaluations(prev =>
      prev.map(e => (e.studentId === studentId ? { ...e, status } : e))
    )
  }

  const handleSave = () => {
    console.log('Saving evaluations:', { domain, subject, objective, evaluations })
    alert('Évaluations sauvegardées avec succès !')
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Évaluation par attendus</h1>

        {/* Selection Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Domain Selection */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Domaine</h2>
            <div className="space-y-2">
              {domains.map(d => (
                <button
                  key={d}
                  onClick={() => {
                    setDomain(d)
                    setSubject('')
                    setObjective('')
                    setEvaluations([])
                  }}
                  className={`w-full text-left px-4 py-2 rounded-lg transition ${
                    domain === d
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>

          {/* Subject Selection */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Matière</h2>
            <div className="space-y-2">
              {domain && subjects[domain] ? (
                subjects[domain].map(s => (
                  <button
                    key={s}
                    onClick={() => {
                      setSubject(s)
                      setObjective('')
                      setEvaluations([])
                    }}
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      subject === s
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {s}
                  </button>
                ))
              ) : (
                <p className="text-gray-500 text-sm">Sélectionnez un domaine</p>
              )}
            </div>
          </div>

          {/* Objective Selection */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Attendu</h2>
            <div className="space-y-2">
              {subject && objectives[subject] ? (
                objectives[subject].map(obj => (
                  <button
                    key={obj}
                    onClick={() => handleObjectiveSelect(obj)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      objective === obj
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {obj}
                  </button>
                ))
              ) : (
                <p className="text-gray-500 text-sm">Sélectionnez une matière</p>
              )}
            </div>
          </div>
        </div>

        {/* Evaluation Grid */}
        {objective && evaluations.length > 0 && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">
                Évaluation : {domain} → {subject} → {objective}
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
                  {students.map(student => {
                    const evaluation = evaluations.find(e => e.studentId === student.id)
                    return (
                      <tr key={student.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {student.firstName} {student.lastName}
                        </td>
                        {statusOrder.map(status => (
                          <td key={status} className="px-4 py-4 text-center">
                            <button
                              onClick={() =>
                                handleStatusChange(student.id, status)
                              }
                              className={`w-8 h-8 rounded-full transition ${
                                evaluation?.status === status
                                  ? `${statusColors[status].bg} ring-2 ring-offset-2 ring-blue-500`
                                  : 'bg-gray-100 hover:bg-gray-200'
                              }`}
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
                onClick={() => {
                  setObjective('')
                  setEvaluations([])
                }}
                className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
              >
                Annuler
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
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
