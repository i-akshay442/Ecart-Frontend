import React from 'react'

function Header() {
  return (
   <>
   <header className='bg-white shadow-md py-4  flex items-center justify-between px-4'>
   
      <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZdS4UpsvzfuyuEcthlMBhquR1aC3TdbinRHQtCSNwPXPNvzjKIDJGa3zQyXp_jt5zhjc&usqp=CAU" alt="" className=' w-[180px] h-[70px] ms-2' />
    

       <div className="flex items-center gap-6 me-7">
          <button className='flex items-center gap-1 px-3 py-2 font-bold hover:bg-gray-200 rounded-md'> Wishlist <i className="fa-solid fa-heart" style={{ color: '#de1212' }}></i></button>
          <button className='flex items-center gap-1 px-3 py-2 font-bold hover:bg-gray-200 rounded-md'> Cart </button>
          <button className='flex items-center gap-1 px-3 py-2 font-bold hover:bg-gray-200 rounded-md'> Orders </button>
          <button className='flex items-center gap-1 px-3 py-2 font-bold hover:bg-gray-200 rounded-md'> Help Center 
            
          </button>
        </div>

    
   
   </header>
   </>
  )
}

export default Header
