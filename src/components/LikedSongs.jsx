import React, { useContext } from 'react';
import { songsData } from '../assets/assets';
import { LikedContext } from '../context/LikedContext';
import HeartIcon from './HeartIcon';
import SongList from './SongList';
import { playlistSummary } from './playlistSummary';
import { addedLabel } from './addedLabel';

const LikedSongs = () => {
    const { likes } = useContext(LikedContext);
    const songs = likes.map((like) => songsData.find((song) => song.id === like.id));
    const summary = playlistSummary(songs);

    return (
        <>
            <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
                <div className="w-48 h-48 shrink-0 rounded flex items-center justify-center bg-linear-to-br from-[#450af5] to-[#c4efd9]">
                    <HeartIcon filled className="w-20 h-20 text-white" />
                </div>
                <div className="flex flex-col">
                    <p>Playlist</p>
                    <h2 className="text-3xl font-bold mb-4 md:text-7xl">Liked Songs</h2>
                    <p>
                        {songs.length > 0
                            ? <><b>{summary.count},</b> {summary.length}</>
                            : '0 Songs'}
                    </p>
                </div>
            </div>
            {songs.length > 0
                ? <SongList songs={songs} dateAdded={(song) => addedLabel(likes.find((like) => like.id === song.id).at)} />
                : <div className="mt-16 text-center">
                    <h3 className="text-2xl font-bold">Songs you like will appear here</h3>
                    <p className="mt-2 text-[#a7a7a7]">Tap the heart next to any song to save it.</p>
                </div>}
        </>
    );
};

export default LikedSongs;
