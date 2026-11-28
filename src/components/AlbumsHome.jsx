import React from 'react'
import { useContext } from 'react';
import { albumsData } from '../assets/assets';
import AlbumItem from './AlbumItem'
import { songsData } from '../assets/assets'
import { artistData } from '../assets/assets'
import SongsItem from './SongsItem';
import ArtistAlbum from './ArtistAlbum';
import LikedLink from './LikedLink';
import MyPlaylists from './MyPlaylists';
import { useCreatePlaylist } from './useCreatePlaylist';
import { PlayerContext } from '../context/PlayerContext';
import { RecentContext } from '../context/RecentContext';


const AlbumsHome = () => {
    const { playWidthId } = useContext(PlayerContext);
    const createPlaylist = useCreatePlaylist();

    const { recentIds } = useContext(RecentContext);
    const recentSongs = recentIds.map((id) => songsData.find((song) => song.id === id));

    const handleCardPlay = (id) => {
        playWidthId(id);
      };

  return (
    <>
    <LikedLink className="flex md:hidden bg-[#4e4f4f88]" />
    <div className="md:hidden mt-2">
      <MyPlaylists />
      <button type="button" onClick={createPlaylist} className="mt-2 rounded-full bg-white px-4 py-1 text-sm font-semibold text-black cursor-pointer">+ Create playlist</button>
    </div>

    <div className="flex flex-wrap lg:w-5/5 mt-2 sm:mx-auto sm:mb-2 -mx-2">
        {recentSongs.map((song) => (
          <div onClick={() => handleCardPlay(song.id)} key={song.id} className="group p-2 w-1/2 md:w-1/3 lg:w-1/4">
            <div className="bg-[#4e4f4f88] rounded flex h-[50px] items-center cursor-pointer relative">
              <img className="rounded w-[50px] h-full shrink-0 object-cover mr-3" src={song.image} alt="" />
              <span className="title-font font-medium truncate pr-2">{song.name}</span>
              <div className="absolute right-5 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="35"
                  height="35"
                  fill="currentColor"
                  className="text-[#a78bfa] bg-black rounded-full ml-10"
                  viewBox="0 0 16 16">
                  <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M6.79 5.093A.5.5 0 0 0 6 5.5v5a.5.5 0 0 0 .79.407l3.5-2.5a.5.5 0 0 0 0-.814z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
    </div>

    <div className='mb-4'>
        <h1 className='my-5 font-bold text-2xl'>Featured Charts</h1>
        <div className='flex overflow-auto'>
        {albumsData.map((item, index) => (
        <AlbumItem key={index} name={item.name} desc={item.desc} id={item.id} image={item.image}/>
        ))}
        </div>
    </div>

    <div className='mb-4'>
        <h1 className='my-5 font-bold text-2xl'>Artist Albums</h1>
        <div className='flex overflow-auto'>
        {artistData.map((item, index)=> (
            <ArtistAlbum key={index} name={item.name} desc={item.desc} id={item.id} image={item.img} />
        ))}
        </div>
    </div>

    <div className='mb-4'>
        <h1 className='my-5 font-bold text-2xl'>Today's Biggest hits</h1>
        <div className='flex overflow-auto'>
        {songsData.map((item, index)=> (
            <SongsItem key={index} name={item.name} desc={item.desc} id={item.id} image={item.image} onSongClick={(song) => playWidthId(song.id)} />
        ))}
        </div>
    </div>

    <p className='pb-4 text-xs text-[#a7a7a7]'>Lee Beats is a portfolio demo. Its tracks, artists and artwork are computer-generated.</p>
    </>
  )
}

export default AlbumsHome
