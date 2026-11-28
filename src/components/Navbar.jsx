import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const onSearchPage = location.pathname === '/search';
  const query = onSearchPage ? new URLSearchParams(location.search).get('q') ?? '' : '';

  // the box keeps its own text so the cursor stays put while typing
  const [text, setText] = useState(query);
  const [lastQuery, setLastQuery] = useState(query);
  // follow the address when it changes (back button, opening a result)
  if (query !== lastQuery) {
    setLastQuery(query);
    setText(query);
  }

  const searchFor = (value) => {
    setText(value);
    // only the first letter adds a history entry, so Back leaves search in one step
    navigate(`/search?q=${encodeURIComponent(value)}`, { replace: onSearchPage });
  };

  return (
    <div className='w-full flex justify-between items-center font-semibold'>
        <div className='flex flex-1 min-w-0 items-center gap-2'>
            <img className='w-[32px] shrink-0 ml-3 mt-2 mb-1 md:m-5 md:mb-1' src={assets.logo} alt="Lee Beats" />
            <div onClick={() => navigate('/')} className="shrink-0 cursor-pointer bg-[#ffffff26] rounded-4xl p-2 mt-2 mb-1 md:m-5 md:mb-1 hover:bg-[#ffffff39]">
                <img className="w-6 md:w-[30px] text-white" src={assets.home_icon} alt="home_icon"/>
            </div>
            <div className="mt-2 md:mt-5 mr-3 md:mr-0 p-1 mb-1 relative flex-1 min-w-0 max-w-[480px]">
                <img className="h-[20px] absolute left-4 top-1/2 transform -translate-y-1/2 text-white pointer-events-none" src={assets.search_icon} alt="search"/>
                {text && <button type="button" onClick={() => searchFor('')} aria-label="Clear search" className="absolute z-10 right-4 top-1/2 -translate-y-1/2 px-2 text-2xl leading-none text-white cursor-pointer">×</button>}
                <input type="text" value={text} onChange={(e) => searchFor(e.target.value)} aria-label="Search" placeholder="Search songs, albums or artists" className={`pl-10 ${text ? 'pr-14' : 'pr-3'} text-white h-[40px] w-full rounded-3xl bg-[#ffffff21] border-none outline-none placeholder-white focus:ring-2 focus:ring-white`}/>
            </div>
        </div>
        <div className='hidden lg:flex items-center mr-10'>
            <p className='bg-purple-300 gap-0 m-5 p-1 mb-1 text-black w-8 h-8 rounded-full flex items-center justify-center'>LB</p>
        </div>
    </div>
  )
}

export default Navbar
