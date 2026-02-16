import { useState } from 'react'

interface ReportCard {
  id: number
  studentName: string
  period: string
  status: 'draft' | 'published'
  createdDate: string
}

export default function ReportCardsPage() {
  const [reportCards, setReportCards] = useState<ReportCard[]>([
    { id: 1, studentName: 'Alice Dupont', period: 'Période 1', status: 'published', createdDate: '2026-02-10' },
    { id: 2, studentName: 'Bob Martin', period: 'Période 1', status: 'draft', createdDate: '2026-02-15' },
    { id: 3, studentName: 'Charlie Bernard', period: 'Période 1', status: 'published', createdDate: '2026-02-12' },
  ])

  const handlePublish = (id: number) => {
    setReportCards(prev =>
      prev.map(rc => (rc.id === id ? { ...rc, status: 'published' as const } : rc))
    )
  }

  const handleDelete = (id: number) => {
    setReportCards(prev => prev.filter(rc => rc.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Bulletins</h1>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            + Nouveau bulletin
          </button>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Élève</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Période</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Statut</th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">Date</th>
                <th className="px-6 py-3 text-right text-sm font-semibold text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {reportCards.map(rc => (
                <tr key={rc.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{rc.studentName}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{rc.period}</td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        rc.status === 'published'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {rc.status === 'published' ? 'Publié' : 'Brouillon'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{rc.createdDate}</td>
                  <td className="px-6 py-4 text-right text-sm space-x-2">
                    <button className="text-blue-600 hover:text-blue-800">Voir</button>
                    {rc.status === 'draft' && (
                      <button
                        onClick={() => handlePublish(rc.id)}
                        className="text-green-600 hover:text-green-800"
                      >
                        Publier
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(rc.id)}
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
