import { useState } from 'react'

const NAV_TABS = [
  { label: 'Dashboard', id: 'dashboard' },
  { label: 'Donor Database', id: 'donor-database' },
  { label: 'Thank-You System', id: 'thank-you-system' },
  { label: 'Major Donor Pipeline', id: 'major-donor-pipeline' },
  { label: 'Grant Integration', id: 'grant-integration' },
  { label: 'Fundraising Campaigns', id: 'fundraising-campaigns' },
]

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  return (
    <div className="min-h-screen flex flex-col bg-respawnLight font-sans">
      {/* Header */}
      <header className="bg-respawnBlue text-white py-4 shadow-md">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
          <div className="flex items-center gap-4">
            {/* Logo area (could add logo image here) */}
            <span className="text-2xl font-bold tracking-tight">ReSpawn Foundation</span>
            <span className="text-sm font-light italic hidden md:inline">A Leading Alliance for Adaptive Gaming</span>
          </div>
          <div className="mt-2 md:mt-0 text-xs md:text-base text-respawnLight font-semibold">
            ReSpawn Donor Hub
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white shadow-sm border-b border-respawnBlue">
        <div className="container mx-auto flex gap-2 px-4 py-2 overflow-x-auto">
          {NAV_TABS.map(tab => (
            <button
              key={tab.id}
              className={`px-4 py-2 rounded-t-md font-medium transition-colors duration-200 focus:outline-none ${activeTab === tab.id ? 'bg-respawnBlue text-white' : 'bg-respawnLight text-respawnBlue hover:bg-respawnTeal hover:text-white'}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Placeholder for now */}
        <div className="bg-white rounded-lg shadow p-8 min-h-[300px] flex flex-col items-center justify-center">
          <h2 className="text-3xl font-bold text-respawnBlue mb-2">ReSpawn Foundation - Donor Management System</h2>
          <p className="text-lg text-respawnDark mb-4">Custom Automation Demo - Built by AIssistVA</p>
          <p className="text-respawnBlue text-center">Welcome! Use the navigation above to explore the Donor Management Hub demo.</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-respawnDark text-respawnLight py-4 text-center text-xs md:text-sm">
        Powered by ReSpawn Foundation | Built by AIssistVA
      </footer>
    </div>
  )
}

export default App
