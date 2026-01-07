import React from 'react'
import Navbaar from './Components/Navbaar'
import ShopByCollections from './Components/ShopByCollections'
import NewArrivals from './Components/NewArrivals'
import BD1 from '../src/assets/BD1.png'
import BD2 from '../src/assets/BD2.png'
import BD3 from '../src/assets/BD3.png'
import HotDeals from './Components/HotDeals'
import FeaturedProducts from './Components/FeaturedProducts'
import CategorySection from './Components/CategorySection'
import InfoSection from './Components/InfoSection'
import Footer from './Components/Footer'


const Home = () => {
  return (
    <div className='overflow-x-hidden'>
      <Navbaar/>
      <ShopByCollections/>
      <div className="mx-2 md:mx-10"><NewArrivals/></div>
      <div className="mt-8 md:mt-15">
        <div className="mx-4 md:mx-10">
          <h1 className='text-2xl md:text-4xl font-semibold'>Today's Best Deals</h1>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-5 mt-5 mb-8 md:mb-10 px-4">
          <div className="w-full sm:w-auto max-w-sm md:max-w-none">
            <img src={BD1} alt="Best Deal 1" className='w-full h-auto rounded-lg shadow-lg' />
          </div>
          <div className="w-full sm:w-auto max-w-sm md:max-w-none">
            <img src={BD2} alt="Best Deal 2" className='w-full h-auto rounded-lg shadow-lg' />
          </div>
          <div className="w-full sm:w-auto max-w-sm md:max-w-none">
            <img src={BD3} alt="Best Deal 3" className='w-full h-auto rounded-lg shadow-lg' />
          </div>
        </div>
      </div>

      <div className="mx-2 md:mx-10">
        <HotDeals/>
      </div>
       <div className="mx-2 md:mx-10"><FeaturedProducts/></div>
       <div className="mx-2 md:mx-10 bg-[#F6F7F8] rounded-2xl">
        <CategorySection/>
        <InfoSection/>
       </div>
       <Footer/>
    </div>
  )
}

export default Home
