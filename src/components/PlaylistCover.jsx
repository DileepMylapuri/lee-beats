import React from 'react';
import { songsData } from '../assets/assets';

// artwork of the first song, or a music note while the playlist is empty
const PlaylistCover = ({ playlist, className }) => {
    const first = songsData.find((song) => song.id === playlist.songs[0]?.id);

    return first
        ? <img className={`${className} shrink-0 rounded object-cover`} src={first.image} alt="" />
        : <span className={`${className} shrink-0 rounded flex items-center justify-center bg-[#282828] text-[#a7a7a7]`} aria-hidden="true">♪</span>;
};

export default PlaylistCover;
