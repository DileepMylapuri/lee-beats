import React from 'react';
import { artistData, assets, songsData } from '../assets/assets';
import { useParams } from 'react-router-dom';
import SongList from './SongList';
import { playlistSummary } from './playlistSummary';

const DisplayArtistAlbum = () => {
    const { name } = useParams();
    const artist = artistData.find((item) => item.name === name);

    if (!artist) {
        return <div>No Data</div>;
    }

    const songs = songsData.filter((song) => song.artist === artist.name);
    const summary = playlistSummary(songs);

    return (
        <>
            <div className=" flex gap-8 flex-col md:flex-row md:items-end">
                <div className="w-[220px] h-[220px] shrink-0 rounded-full overflow-hidden">
                    <img className="w-full h-full object-cover" src={artist.img} alt={artist.name} />
                </div>

                <div className="flex flex-col">
                    <p className='font-semibold'>Artist</p>
                    <h2 className="text-3xl font-bold mb-4 md:text-6xl">{artist.name}</h2>
                    <h4 className='m-1'>{artist.desc}</h4>
                    <p className="pt-4">
                        <img className="inline-block w-5" src={assets.logo} alt="" />
                        {' '}<b>Lee Beats</b>
                        . <b>{summary.count},</b> {summary.length}
                    </p>
                </div>
            </div>
            <SongList songs={songs} roundImages />
        </>
    );
};

export default DisplayArtistAlbum;
