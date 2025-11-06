import React from 'react'

function ProductCard({item}) {
  return (
    <>
<div className="bg-white shadow-lg rounded-lg flex flex-col p-4 mb-4 items-center text-center hover:shadow-2xl transition max-w-xs ">
        <img
          src={item.image}
          alt={item.name}
          className=" h-32 object-contain mb-3"
        />
        <h2 className="text-lg font-bold mb-2">{item.name}</h2>
        <p className="text-md text-gray-600">₹{item.price}</p>
        <p className="text-sm text-gray-500">{item.category}</p>
        <p className="text-yellow-500 font-medium">⭐ {item.rating}</p>
        <div className=' justify-end items-end gap-4'>
       <button className='px-3 py-2 shadow-md  mb-4 hover:bg-gray-200 mt-4 rounded-lg item-end justify-end'>❤️Whishlist</button>
       <button className='px-3 py-2 rounded-lg shadow-md hover:bg-gray-200 item-end justify-end'>Add to Cart</button>
</div>
      </div>
    </>
  )
}

export default ProductCard
