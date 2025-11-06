import React from 'react'

function FilterPanel({ onFilterChange }) {
  return (
    <div className="flex flex-col gap-4 bg-orange-100 p-4 rounded shadow-md h-full ">
      <h2 className="text-lg font-bold mb-2">Filters</h2>

      {/* Category Filter */}
      <div>
        <h4 className="font-medium mb-1 italic">Category</h4>
        <select
          onChange={(e) => onFilterChange('category', e.target.value)}
          className="w-full border px-2 py-1 rounded"
        >
          <option value="">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Men's Clothing">Men's Clothing</option>
          <option value="Bags">Bags</option>
          <option value="Jewellery">Jewellery</option>
        </select>
      </div>

      {/* Price Filter */}
      <div>
        <h4 className="font-medium mb-1 italic">Price Range</h4>
        <select
          onChange={(e) => onFilterChange('price', e.target.value)}
          className="w-full border px-2 py-1 rounded"
        >
          <option value="">All</option>
          <option value="0-1000">₹0 - ₹1000</option>
          <option value="1001-3000">₹1001 - ₹3000</option>
          <option value="3001-6000">₹3001 - ₹6000</option>
        </select>
      </div>

      {/* Rating Filter */}
      <div>
        <h4 className="font-medium mb-1 italic">Rating</h4>
        <select
          onChange={(e) => onFilterChange('rating', e.target.value)}
          className="w-full border px-2 py-1 rounded"
        >
          <option value="">All</option>
          <option value="4">4★ & up</option>
          <option value="3">3★ & up</option>
        </select>
      </div>

       {/* sorting  */}
       
<div>
  <h4 className="font-medium mb-1 italic">Sort By</h4>
  <select
    onChange={(e) => onFilterChange('sort', e.target.value)}
    className="w-full border px-2 py-1 rounded"
  >
    <option value="">None</option>
    <option value="low-to-high">Price: Low → High</option>
    <option value="high-to-low">Price: High → Low</option>
  </select>
</div>
 



       
    </div>
  )
}

export default FilterPanel
