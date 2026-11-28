import React, { useEffect, useRef } from 'react'
import AlbumsHome from './AlbumsHome'
import DisplayAlbum from './DisplayAlbum'
import { albumsData } from '../assets/assets';
import { Route, Routes, useLocation } from 'react-router-dom';
import DisplayArtistAlbum from './DisplayAritstAlbum';
import SearchResults from './SearchResults';
import LikedSongs from './LikedSongs';
import DisplayPlaylist from './DisplayPlaylist';

const Display = () => {

  const displayRef = useRef();
  const location = useLocation();
  const isAlbum  = location.pathname.includes('album');
  const albumId = isAlbum ? location.pathname.split('/').pop() : null;

  useEffect(()=>{
    // a new page or new search starts at the top
    displayRef.current.scrollTop = 0;
    if (isAlbum && albumsData[Number(albumId)]) {
      const bgColor = albumsData[Number(albumId)].bgColor;
      displayRef.current.style.background = `linear-gradient(${bgColor}, #121212)`;
    } else if (location.pathname === '/liked') {
      displayRef.current.style.background = `linear-gradient(#4c3a91, #121212)`;
    } else {
      displayRef.current.style.background = `#121212`; // Fixed typo: removed extra )
    }
  }, [location]);

  return (
    <div ref={displayRef} className='flex-1 min-w-0 m-2 px-4 md:px-6 pt-4 rounded bg-[#121212] text-white overflow-auto'>
        <Routes>
          <Route path='/' element={<AlbumsHome />} />
          <Route path='/search' element={<SearchResults />} />
          <Route path='/liked' element={<LikedSongs />} />
          <Route path='/playlist/:playlistId' element={<DisplayPlaylist />} />
          <Route path='/album/:id' element={<DisplayAlbum />} />
          <Route path='/album/:id/:name' element={<DisplayArtistAlbum />} />
        </Routes>
    </div>
  )
}

export default Display
