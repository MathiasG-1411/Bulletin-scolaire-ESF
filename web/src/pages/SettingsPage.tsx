import { useState } from 'react'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    colorA: '#22C55E',
    colorVA: '#EAB308',
    colorNA: '#EF4444',
    colorNE: '#9CA3AF',
    colorABS: '#F5F5F5',
    schoolName: 'École Primaire',
    schoolYear: '2025-2026',
    period1Start: '2025-09-01',
    period1End: '2025-11-30',
    period2Start: '2025-12-01',
    period2End: '2026-02-28',
    period3Start: '2026-03-01',
    period3End: '2026-06-30',
    enableAnalytics: true,
    enableComments: true,
  })

  const handleColorChange = (key: keyof typeof settings, value: string) => {
    setSettings({ ...settings, [key]: value } as typeof settings)
  }

  const handleTextChange = (key: keyof typeof settings, value: string) => {
    setSettings({ ...settings, [key]: value } as typeof settings)
  }

  const handleToggle = (key: keyof typeof settings) => {
    setSettings({ ...settings, [key]: !settings[key as keyof typeof settings] } as typeof settings)
  }

  const handleSave = () => {
    alert('Paramètres sauvegardés avec succès !')
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Paramètres</h1>

        <div className="space-y-8">
          {/* School Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Informations de l'école</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Nom de l'école</label>
                <input
                  type="text"
                  value={settings.schoolName}
                  onChange={(e) => handleTextChange('schoolName', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Année scolaire</label>
                <input
                  type="text"
                  value={settings.schoolYear}
                  onChange={(e) => handleTextChange('schoolYear', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Periods Configuration */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Périodes scolaires</h2>
            <div className="space-y-6">
              {[1, 2, 3].map(period => (
                <div key={period} className="border-b border-gray-200 pb-6 last:border-b-0">
                  <h3 className="font-medium text-gray-900 mb-3">Période {period}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
                      <input
                        type="date"
                        value={settings[`period${period}Start` as keyof typeof settings] as string}
                        onChange={(e) => handleTextChange(`period${period}Start` as keyof typeof settings, e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date de fin</label>
                      <input
                        type="date"
                        value={settings[`period${period}End` as keyof typeof settings] as string}
                        onChange={(e) => handleTextChange(`period${period}End` as keyof typeof settings, e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Colors Configuration */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Couleurs d'évaluation</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                { key: 'colorA', label: 'Acquis (A)' },
                { key: 'colorVA', label: 'En voie (VA)' },
                { key: 'colorNA', label: 'Non acquis (NA)' },
                { key: 'colorNE', label: 'Non évalué (NE)' },
                { key: 'colorABS', label: 'Absent (ABS)' },
              ].map(({ key, label }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={settings[key as keyof typeof settings] as string}
                      onChange={(e) => handleColorChange(key as keyof typeof settings, e.target.value)}
                      className="w-12 h-10 rounded border border-gray-300 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={settings[key as keyof typeof settings] as string}
                      onChange={(e) => handleColorChange(key as keyof typeof settings, e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features Configuration */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Fonctionnalités</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Analyses par classe/matière</p>
                  <p className="text-sm text-gray-600">Afficher les analyses statistiques</p>
                </div>
                <button
                  onClick={() => handleToggle('enableAnalytics')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                    settings.enableAnalytics ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      settings.enableAnalytics ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">Commentaires/Défis</p>
                  <p className="text-sm text-gray-600">Permettre les commentaires des enseignants</p>
                </div>
                <button
                  onClick={() => handleToggle('enableComments')}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                    settings.enableComments ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                      settings.enableComments ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end gap-4">
            <button className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
              Annuler
            </button>
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              Enregistrer les paramètres
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
