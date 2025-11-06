import React, { useState } from 'react'
import './App.css'
import Header from './components/Header'
import FilterPanel from './components/FilterPanel'
import ProductCard from './components/ProductCard'
import products from './data/products.json'
import Footer from './components/Footer'
import BannerCarousel from './components/BannerCarousel'




 
function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedPrice, setSelectedPrice] = useState('')
  const [selectedRating, setSelectedRating] = useState('')
  const [sortOrder,setSortOrder] = useState('')
  

  const handleFilterChange = (type, value) => {
    if (type === 'category') setSelectedCategory(value)
    if (type === 'price') setSelectedPrice(value)
    if (type === 'rating') setSelectedRating(value)
    if (type === 'sort') setSortOrder(value)
  }


  const filteredProducts = products
    .filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesCategory = selectedCategory ? item.category === selectedCategory : true
      const matchesPrice = (() => {
        if (!selectedPrice) return true
        const [min, max] = selectedPrice.split('-').map(Number)
        return item.price >= min && item.price <= max
      })()
      const matchesRating = selectedRating ? item.rating >= parseFloat(selectedRating) : true

      return matchesSearch && matchesCategory && matchesPrice && matchesRating
    })


    .sort((a, b) => {
    if (sortOrder === 'low-to-high') return a.price - b.price
    if (sortOrder === 'high-to-low') return b.price - a.price
    return 0
  })
    

  return (
    <>   
      <Header />
     
  
      {/* Search and Sort Row */}
      <div className=" justify-center flex items-center w-full h-[170px] bg-cover bg-center px-6 mb-3  rounded " style={{backgroundImage:'url(https://t4.ftcdn.net/jpg/11/48/00/81/360_F_1148008156_duKQh6UEoYzJcdCrSY51ZTQ7MmULaHX3.jpg)',}}>
        <input 
          type="text"
          placeholder="Search here..."
          className="border px-4 py-2 rounded-xl w-1/2 italic bg-opacity-80 focus-outline-none shadow-md "
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className='px-4 bg-blue-400 ms-4 text-white font-bold italic hover:bg-blue-500 shadow-xl py-2 rounded-lg'>Search</button>
        </div>
        
       
        <BannerCarousel/>
      

      {/* Layout: Filter Panel + Product Grid */}
      <div className="flex px-6 gap-4">
        {/* Filter Panel - always visible */}
        <div className="w-50  shrink-0">
          <FilterPanel onFilterChange={handleFilterChange} />
          
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 flex-grow">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <ProductCard key={item.id} item={item} />
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">
              No products found.
            </p>
          )}

        
        
</div>
        
      </div>

      
      <Footer/>
    </>
  )
}

export default App
