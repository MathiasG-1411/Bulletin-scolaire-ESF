import { useState } from 'react'

export default function StudentProfilePage() {
  const [selectedStudent, setSelectedStudent] = useState('Alice Dupont')

  const students = ['Alice Dupont', 'Bob Martin', 'Charlie Bernard', 'Diana Leclerc']

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Dossier d'élève</h1>

        {/* Student Selection */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">Sélectionner un élève</label>
          <select
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {students.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Student Info */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="w-20 h-20 bg-blue-200 rounded-full mx-auto mb-4"></div>
              <h2 className="text-2xl font-bold text-gray-900 text-center mb-2">{selectedStudent}</h2>
              <p className="text-gray-600 text-center text-sm mb-4">Classe 4A</p>
              
              <div className="space-y-3 border-t border-gray-200 pt-4">
                <div>
                  <p className="text-xs text-gray-500 uppercase">N° Inscription</p>
                  <p className="text-sm font-medium text-gray-900">A001</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Date de naissance</p>
                  <p className="text-sm font-medium text-gray-900">15/03/2015</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase">Année scolaire</p>
                  <p className="text-sm font-medium text-gray-900">2025-2026</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Profile Data */}
          <div className="lg:col-span-2 space-y-6">
            {/* Strengths */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Forces</h3>
              <div className="space-y-2">
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <p className="text-gray-700">Très bon en mathématiques</p>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <p className="text-gray-700">Participation active en classe</p>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-2">✓</span>
                  <p className="text-gray-700">Travail autonome développé</p>
                </div>
              </div>
            </div>

            {/* Areas for Development */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Points à développer</h3>
              <div className="space-y-2">
                <div className="flex items-start">
                  <span className="text-yellow-600 mr-2">!</span>
                  <p className="text-gray-700">Expression écrite à améliorer</p>
                </div>
                <div className="flex items-start">
                  <span className="text-yellow-600 mr-2">!</span>
                  <p className="text-gray-700">Concentration lors des travaux en groupe</p>
                </div>
              </div>
            </div>

            {/* Acquisition Summary */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Résumé des acquisitions</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Acquis</span>
                    <span className="text-sm font-medium text-green-600">65%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">En voie d'acquisition</span>
                    <span className="text-sm font-medium text-yellow-600">25%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '25%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm font-medium text-gray-700">Non acquis</span>
                    <span className="text-sm font-medium text-red-600">10%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-red-600 h-2 rounded-full" style={{ width: '10%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
