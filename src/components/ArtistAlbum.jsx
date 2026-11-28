import React from 'react'
import { useNavigate } from 'react-router-dom';
import { songsData } from '../assets/assets';
import CardPlayButton from './CardPlayButton';


const ArtistAlbum = ({image, name, desc, id}) => {

    const navigate = useNavigate();
    const songs = songsData.filter((song) => song.artist === name);


  return (
    <div onClick={() => navigate(`/album/${id}/${name}`)} className='group relative w-[180px] p-2 px-3 cursor-pointer hover:bg-[#ffffff26] flex flex-col items-center text-center'>
    <div className="w-[160px] h-[160px] rounded-full overflow-hidden mb-3">
      <img className="w-full h-full object-cover" src={image} alt={name} />

    </div>
    <p className="font-bold mt-2 mb-1">{name}</p>
    <p className="text-slate-200 text-sm">{desc}</p>
    <CardPlayButton songs={songs} name={name} />
    </div>
  )
}
export default ArtistAlbum
