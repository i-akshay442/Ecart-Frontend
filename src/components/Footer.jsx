import React from 'react'

function Footer() {
  return (
   <footer className="bg-gray-900 text-white py-12 px-12 mt-8">
    <div className="  bg-cover max-w-6xl mx-auto   mb-6 p-4">
      <img src="https://m.web2application.com/wp-content/uploads/2023/07/how-to-make-people-download-your-app.jpg" alt="" className=' rounded-lg w-[400px] h-[200px]' />
    </div>
  <div className="max-w-6xl mx-auto px-6">
    {/* Link columns */}
    <div className="grid grid-cols-1 md:grid-cols-5 gap-6 border-b border-gray-700 pb-8 mb-8">
      <div>
        <h3 className="text-gray-400 font-semibold mb-4">Company</h3>
        <ul className="space-y-2">
          <li><a href="#" className="hover:underline">About Us</a></li>
          <li><a href="#" className="hover:underline">Team</a></li>
          <li><a href="#" className="hover:underline">Careers</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-gray-400 font-semibold mb-4">Contact</h3>
        <ul className="space-y-2">
          <li><a href="#" className="hover:underline">Help & Support</a></li>
          <li><a href="#" className="hover:underline">Partner With Us</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-gray-400 font-semibold mb-4">Legal</h3>
        <ul className="space-y-2">
          <li><a href="#" className="hover:underline">Terms & Conditions</a></li>
          <li><a href="#" className="hover:underline">Privacy Policy</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-gray-400 font-semibold mb-4">Category</h3>
        <ul className="space-y-2">
          <li><a href="#" className="hover:underline">Electronics</a></li>
          <li><a href="#" className="hover:underline">Gadgets</a></li>
          <li><a href="#" className="hover:underline">Jewellery</a></li>
          <li><a href="#" className="hover:underline">fashion clothes</a></li>
        </ul>
      </div>
      <div>
        <h3 className="text-gray-400 font-semibold mb-4">Download App</h3>
        <div className="flex  flex-col items-center space-y-4">
          <a href="#"><img src="https://static.vecteezy.com/system/resources/thumbnails/046/861/639/small/app-store-icon-on-a-transparent-background-free-png.png" alt="App Store" className="h-16 transition transform hover:scale-110 "/></a>
          <a href="#"><img src="https://static.vecteezy.com/system/resources/previews/022/613/026/non_2x/google-play-store-icon-logo-symbol-free-png.png" alt="Google Play" className="h-12 transition transform hover:scale-110"/></a>
        </div>
      </div>
    </div>

    {/* Bottom section */}
    <div className="flex flex-col md:flex-row items-center md:justify-between space-y-4 md:space-y-0">
      <div className="flex items-center space-x-4">
        {/* Replace with your logo */}
        <div className="text-2xl flex justify-center font-bold">E‑Cart</div>
        <span className="text-gray-500">© {new Date().getFullYear()}</span>
         <img src="https://t3.ftcdn.net/jpg/09/47/24/02/360_F_947240266_vILwmKGTvRMeF5qUI3JdmafagYMSBj69.jpg" alt="" className='w-[150px]'/>
      </div>
      <div className="flex space-x-4">
        <a href="#"><img src="https://static.vecteezy.com/system/resources/previews/018/930/698/non_2x/facebook-logo-facebook-icon-transparent-free-png.png" alt="Facebook" className="h-10 w-10 transition transform hover:scale-110"/></a>
        <a href="#"><img src="https://static.vecteezy.com/system/resources/previews/042/148/632/non_2x/instagram-logo-instagram-social-media-icon-free-png.png" alt="Instagram" className="h-10 w-10 transition transform hover:scale-110"/></a>
        <a href="#"><img src="https://static.vecteezy.com/system/resources/previews/042/148/611/non_2x/new-twitter-x-logo-twitter-icon-x-social-media-icon-free-png.png" alt="Twitter" className="h-10 w-10 transition transform hover:scale-110"/></a>
      </div>
    </div>
  </div>
</footer>

  )
}

export default Footer
