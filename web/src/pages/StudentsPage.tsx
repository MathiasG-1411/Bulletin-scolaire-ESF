import { useState } from 'react'

interface Student {
  id: number
  firstName: string
  lastName: string
  registrationNumber: string
  dateOfBirth: string
  currentClass: string
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, firstName: 'Alice', lastName: 'Dupont', registrationNumber: 'A001', dateOfBirth: '2015-03-15', currentClass: '4A' },
    { id: 2, firstName: 'Bob', lastName: 'Martin', registrationNumber: 'A002', dateOfBirth: '2015-07-22', currentClass: '4A' },
    { id: 3, firstName: 'Charlie', lastName: 'Bernard', registrationNumber: 'A003', dateOfBirth: '2015-11-08', currentClass: '4B' },
  ])
  const [searchTerm, setSearchTerm] = useState('')
  const [showNewForm, setShowNewForm] = useState(false)
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    registrationNumber: '',
    dateOfBirth: '',
    currentClass: '',
  })

  const filteredStudents = students.filter(s =>
    `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddStudent = () => {
    if (formData.firstName && formData.lastName && formData.registrationNumber) {
      setStudents([
        ...students,
        {
          id: Math.max(...students.map(s => s.id), 0) + 1,
          ...formData,
        },
      ])
      setFormData({
        firstName: '',
        lastName: '',
        registrationNumber: '',
        dateOfBirth: '',
        currentClass: '',
      })
      setShowNewForm(false)
    }
  }

  const handleDeleteStudent = (id: number) => {
    setStudents(students.filter(s => s.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gestion des élèves</h1>
          <button
            onClick={() => setShowNewForm(true)}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            + Ajouter un élève
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <input
            type="text"
            placeholder="Rechercher un élève..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* New Student Form Modal */}
        {showNewForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Ajouter un élève</h2>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Prénom"
                  value={formData.firstName}
                  onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Nom"
                  value={formData.lastName}
                  onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Numéro d'inscription"
                  value={formData.registrationNumber}
                  onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Classe"
                  value={formData.currentClass}
                  onChange={(e) => setFormData({ ...formData, currentClass: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={() => setShowNewForm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition"
                >
                  Annuler
                </button>
                <button
                  onClick={handleAddStudent}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Students Table */}
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Nom</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">N° Inscription</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date de naissance</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Classe</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredStudents.map(student => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">
                    {student.firstName} {student.lastName}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.registrationNumber}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.dateOfBirth}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{student.currentClass}</td>
                  <td className="px-6 py-4 text-right text-sm space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">Voir</button>
                    <button className="text-gray-600 hover:text-gray-800">Modifier</button>
                    <button
                      onClick={() => handleDeleteStudent(student.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
