import React from 'react';
import { albumsData, assets, songsData } from '../assets/assets';
import { useParams } from 'react-router-dom';
import SongList from './SongList';
import { playlistSummary } from './playlistSummary';

const DisplayAlbum = () => {
    const { id } = useParams();
    const albumData = albumsData[id];

    if (!albumData) {
        return <div>No Data</div>;
    }

    const songs = albumData.songIds.map((songId) => songsData.find((song) => song.id === songId));
    const summary = playlistSummary(songs);

    return (
        <>
            <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
                <img className="w-48 rounded" src={albumData.image} alt="albumData" />
                <div className="flex flex-col">
                    <p>Playlist</p>
                    <h2 className="text-3xl font-bold mb-4 md:text-7xl">{albumData.name}</h2>
                    <h4>{albumData.desc}</h4>
                    <p className="pt-4">
                        <img className="inline-block w-5" src={assets.logo} alt="" />
                        {' '}<b>Lee Beats</b>
                        . <b>{summary.count},</b> {summary.length}
                    </p>
                </div>
            </div>
            <SongList songs={songs} />
        </>
    );
};

export default DisplayAlbum;
