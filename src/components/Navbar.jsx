import React, { useContext, useEffect } from 'react'
import {NavLink} from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets } from '../assets/assets.js'

const Navbar = () => {
    const {setShowUserForm, setSearchQuery, searchQuery, navigate}= useContext(AppContext);
    useEffect(()=> {
        if(searchQuery.trim().length > 0) {
            navigate('/manage')
        }
    }, [searchQuery])
  return (
    <div className='flex justify-between items-center h-16 w-full px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw] border-b border-b-gray-400'>
        <NavLink to='/' className='font-medium text-2xl'>
            Bank <span className='text-green-500'>Management.</span>
        </NavLink>
        <div className='flex items-center gap-8'>
            <div className='flex text-sm border border-green-500 rounded-full px-4 py-2 items-center gap-2'>
                <input className='outline-none w-full' type="text" placeholder='Search' onChange={(e)=> setSearchQuery(e.target.value)} />
                <img className='h-4.5 w-4.5' src={assets.search_icon} alt="" />
            </div>
            <NavLink to='/manage' className='font-medium hover:text-green-500 flex flex-col items-center'>
                <p>Manage Accounts</p>
                <hr className="w-3/4 border-none bg-green-500 h-[1.6px] hidden" />
            </NavLink>
            <button onClick={()=> setShowUserForm(true)} type="button" className='cursor-pointer text-sm font-medium text-white px-8 py-2.5 rounded bg-green-500 hover:bg-green-600'>
                New Account
            </button>
        </div>
    </div>
  )
}

export default Navbar