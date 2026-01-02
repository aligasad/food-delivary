import React from 'react'
import './Header.css';
const Header = () => {
  return (
    <div className='header  '>
      <div className='header-contents absolute flex flex-col items-start gap-[1.5vw] max-w-[50%] bottom-[10%] left-[6vw] '>
        <h2 className=''>Order your favourite food!</h2>
        <p className=' text-[#fff] text-[1vw] '> Lorem ipsum dolor sit amet consectetur adipisicing elit. Error distinctio corporis accusantium quidem qui! Vero distinctio dolore velit quisquam amet beatae voluptatum tempora voluptatibus sequi dolorum? Iure rerum harum sit!</p>
        <button className='btn cursor-pointer  transition-colors duration-500 '>View Menu</button>
      </div>
    </div>
  )
}

export default Header
