import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';


function BannerCarousel() {
  return (
    
<div className="flex items-start px-6 my-6 gap-8 flex-wrap ">
  {/* Left: Carousel */}
  <div className="w-[570px] transition-transform transform hover:scale-105 w-[200px] h-[250px]">
    <Swiper
      modules={[Autoplay]}
      spaceBetween={20}
      slidesPerView={1}
      loop={true}
      autoplay={{ delay: 2000 }}
      className="rounded-xl shadow-xl"
    >
      <SwiperSlide>
        <img
          src="https://marketplace.canva.com/EAGBifseftQ/1/0/1600w/canva-white-and-purple-holographic-new-arrival-banner-xXp1XiKZxek.jpg"
          alt="Slide 1"
          className="w-full h-60 object-cover rounded"
        />
      </SwiperSlide>
      <SwiperSlide>
        <img
          src="https://www.shutterstock.com/shutterstock/photos/1311720941/display_1500/stock-vector-shopping-online-special-offer-summer-super-sale-yellow-background-on-mobile-1311720941.jpg"
          alt="Slide 2"
          className="w-full h-60 object-cover rounded"
        />
      </SwiperSlide>
      <SwiperSlide>
        <img
          src="https://marketplace.canva.com/EAFGd4tgXXU/1/0/1600w/canva-purple-abstract-fashion-sale-banner-landscape-oqSFZt0L478.jpg"
          alt="Slide 3"
          className="w-full h-60 object-cover rounded"
        />
      </SwiperSlide>
    </Swiper>
  </div>

 {/* Right: Image Thumbnails */}
<div className="flex flex-wrap gap-3 ml-2">
  <img
    src="https://mir-s3-cdn-cf.behance.net/project_modules/hd/f52f6237807899.574d55a01cc19.jpg"
    alt="Ad 1"
    className="rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 w-[200px] h-[250px] hover:w-[350px]"
  />
  <img
    src="https://img.freepik.com/premium-psd/headphone-sale-social-media-post-template_597327-519.jpg"
    alt="Ad 2"
    className="rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 w-[200px] h-[250px] hover:w-[350px]"
  />
  <img
    src="https://img.freepik.com/premium-psd/pink-ad-smart-women-s-clothes-with-woman-it_670547-601.jpg"
    alt="Ad 3"
    className="rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 w-[200px] h-[250px] hover:w-[350px]"
  />
  <img
    src="https://d1csarkz8obe9u.cloudfront.net/posterpreviews/sport-shoes-sale-design-template-f4b30ad077587a0bff9e4672693d14a6_screen.jpg?ts=1690356773"
    alt="Ad 4"
    className="rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 w-[200px] h-[250px] hover:w-[350px]"
  />
</div>
 
</div>


    
  );
}


export default BannerCarousel
