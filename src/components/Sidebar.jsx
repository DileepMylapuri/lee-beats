import React, { useMemo, useState } from 'react';
import { artistData } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import LikedLink from './LikedLink';
import MyPlaylists from './MyPlaylists';
import { useCreatePlaylist } from './useCreatePlaylist';

const Sidebar = () => {
  const [show, setShow] = useState(false);
  const [search, setSearch] = useState('');

  const filterArtist = useMemo(()=>{
    return artistData.filter((a)=>{
      return a.name.toLocaleLowerCase().includes(search.toLocaleLowerCase());
    })
  }, [search]);

  const navigate = useNavigate();
  const createPlaylist = useCreatePlaylist();

  return (
    <div className="hidden md:block w-64 lg:w-80 shrink-0 bg-[#0f1b1aba] rounded my-2 ml-2 text-white p-4 overflow-y-auto">
      <div className="flex flex-col">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <svg
              className="w-6 h-6 text-white"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 384 512"
              fill="currentColor"
            >
              <path d="M190.4 74.1c5.6-16.8-3.5-34.9-20.2-40.5s-34.9 3.5-40.5 20.2l-128 384c-5.6 16.8 3.5 34.9 20.2 40.5s34.9-3.5 40.5-20.2l128-384zm70.9-41.7c-17.4-2.9-33.9 8.9-36.8 26.3l-64 384c-2.9 17.4 8.9 33.9 26.3 36.8s33.9-8.9 36.8-26.3l64-384c2.9-17.4-8.9-33.9-26.3-36.8zM352 32c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32s32-14.3 32-32V64c0-17.7-14.3-32-32-32z" />
            </svg>
            <label className="text-white font-semibold">Your Library</label>
          </div>
          <div className="flex items-center">
            <button type="button" onClick={createPlaylist} title="Create a playlist" className="bg-white text-black px-2 py-1 rounded-md text-sm flex items-center cursor-pointer">
              <svg className="w-4 h-4 mr-1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" fill="currentColor">
                <path d="M256 80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 144L48 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l144 0 0 144c0 17.7 14.3 32 32 32s32-14.3 32-32l0-144 144 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-144 0 0-144z"/>
              </svg>
              Create
            </button>
          </div>
        </div>

        <LikedLink className="flex mt-4" />
        <MyPlaylists />

        <p className="mt-4 font-semibold text-sm text-white">Artists</p>

        <div className="flex items-center mt-2">
          <div className="cursor-pointer" onClick={() => setShow(!show)}>
            <svg className="w-5 h-5 text-white mr-2" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor">
              <path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/>
            </svg>
          </div>
          {show && (
            <input 
              value={search}  
              onChange={e => setSearch(e.target.value)}
              type="text"
              placeholder="Search in artists"
              className="bg-gray-800 text-white border border-gray-600 rounded-md px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}
        </div>

        <div className="mt-5 space-y-4">
          {filterArtist.map((artist) => (
            <div onClick={() => navigate(`/album/${artist.id}/${artist.name}`)}
              className="flex items-center h-[50px] p-5 cursor-pointer hover:bg-[#1b2523cf] space-x-3" key={artist.id}>
              <img className="w-10 h-10 rounded-full object-cover" src={artist.img} alt={artist.name} />
              <h4 className="text-sm font-medium">{artist.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
