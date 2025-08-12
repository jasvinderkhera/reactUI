import React, { useState } from 'react';
import {Link} from 'react-router-dom';
import logo from '../../assets/images/logo.webp'
import bars from '../../assets/icons/bars.svg'
import cross from '../../assets/icons/cross.svg'
import './Navbar.css'

const Navbar = () => {
  const[menuVisible, setMenuVisible] = useState(false)

  return (
    <nav className='d-flex justify-content-between align-items-center px-3 py-4'>
      <div className="logo"><img src={logo}  alt="Website Logo"
      style={{ width: '150px', height: 'auto' }} /></div>
      <div className={`navigations ${menuVisible ? 'show' : 'hide'}`}>
       <div className="navigation-box gap-3 align-items-center">
         <Link to='/' className='nav-link text-white' onClick={()=>setMenuVisible(false)}>Home</Link>
        <Link to='/about' className='nav-link text-white' onClick={()=>setMenuVisible(false)}>About</Link>
       </div>
      </div>
      <div className="subs_btn">
        <button className='btn btn-danger d-md-flex d-none'>Subscribe</button>
        <button onClick={()=>{setMenuVisible(prev => !prev)}} className='bg-black border border-0'><img src={ menuVisible === false ? bars : cross} alt="menu-icon" className='d-flex d-md-none menu-icon' style={{height:"35px",width:"35px"}} /></button>

      </div>
    </nav>
  )
}

export default Navbar