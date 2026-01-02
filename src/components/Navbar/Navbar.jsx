import  './Navbar.css'
import { assets } from '../../assets/frontend_assets/assets'
import { useState } from 'react'

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  return (
    <div className='py-5 flex items-center justify-between '>
      <img src={assets.logo} alt="" className='w-36' />
      <ul className='flex gap-6 text-[#49557e] text-[18px] cursor-pointer'>
        <li onClick={()=>setMenu("home")} className={menu==="home"?"active":""}>Home</li>
        <li onClick={()=>setMenu("menu")} className={menu==="menu"?"active":""}>Menu</li>
        <li onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app"?"active":""}>Mobile-App</li>
        <li onClick={()=>setMenu("contact-us")} className={menu==="contact-us"?"active":""}>Contact us</li>
      </ul>
      <div className='flex items-center justify-between gap-5'>
        <img src={assets.search_icon} alt="" />
        <div className='relative '>
          <img src={assets.basket_icon} alt="" />
          <div className='dot absolute top-[-8px] right-[-8px] min-w-2.5 min-h-2.5 bg-orange-600 rounded-[5px]  '></div>
        </div>
        <button className='bg-transparent text-base text-[#49557e] border border-orange-600 py-2.5 px-7 rounded-full cursor-pointer hover:bg-[#fff4f2] transition-colors duration-300 '>sign in</button>
      </div>
    </div>
  )
}

export default Navbar
