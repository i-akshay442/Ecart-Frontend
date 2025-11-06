import React, { useState } from 'react'
import FilterPanel from './FilterPanel'

function FilterToggle({ onFilterChange }) {
  const [showPanel, setShowPanel] = useState(false)

  const togglePanel = () => setShowPanel(!showPanel)

  return (
    <div className="relative">
      <button
        onClick={togglePanel}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        🧰 Filters
      </button>

      {showPanel && (
        <div className="absolute top-12 right-0 z-50">
          <FilterPanel
            onClose={() => setShowPanel(false)}
            onFilterChange={onFilterChange}
          />
        </div>
      )}
    </div>
  )
}

export default FilterToggle
