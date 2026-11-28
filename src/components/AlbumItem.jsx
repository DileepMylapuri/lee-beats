import React from 'react'
import { useNavigate } from 'react-router-dom';
import { albumsData, songsData } from '../assets/assets';
import CardPlayButton from './CardPlayButton';


const AlbumItem = ({image, name, desc, id}) => {

    const navigate = useNavigate();
    const songs = albumsData[id].songIds.map((songId) => songsData.find((song) => song.id === songId));


  return (
  <div onClick={() => navigate(`/album/${id}`)} className="group relative min-w-[180px] p-2 px-3 rounded cursor-pointer hover:bg-[#ffffff26]">
    <img className="rounded" src={image} alt="image" />
    <p className="font-bold mt-2 mb-1 text-white">{name}</p>
    <p className="text-slate-200 text-sm">{desc}</p>
    <CardPlayButton songs={songs} name={name} />
  </div>

  )
}
export default AlbumItem
