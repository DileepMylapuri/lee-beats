import React, { useState } from 'react';
import { songsData } from '../assets/assets';
import { search, songText, toWords } from './searchSongs';

// songs that are not in the playlist yet, each with an Add button
const AddSongs = ({ playlist, onAdd }) => {
    const [query, setQuery] = useState('');
    const others = songsData.filter((song) => !playlist.songs.some((entry) => entry.id === song.id));
    const matches = search(others, toWords(query), songText);

    return (
        <section className="mt-10 pb-4">
            <h3 className="text-2xl font-bold">Add songs</h3>
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search songs to add"
                placeholder="Search by song, movie or artist"
                className="mt-3 mb-3 h-10 w-full max-w-md rounded bg-[#ffffff21] px-3 outline-none focus:ring-2 focus:ring-white"
            />
            {matches.length === 0 && (
                <p className="text-[#a7a7a7]">
                    {others.length === 0 ? 'Every song is already in this playlist.' : 'No songs match your search.'}
                </p>
            )}
            {matches.map((song) => (
                <div key={song.id} className="flex items-center gap-3 p-2 rounded hover:bg-[#ffffff1a]">
                    <img className="w-10 h-10 shrink-0 object-cover" src={song.image} alt="" />
                    <div className="flex-1 min-w-0">
                        <p className="truncate font-semibold">{song.name}</p>
                        <p className="truncate text-sm text-[#a7a7a7]">{song.artist} · {song.album}</p>
                    </div>
                    <button
                        type="button"
                        onClick={() => onAdd(song)}
                        aria-label={`Add ${song.name}`}
                        className="shrink-0 rounded-full border border-[#727272] px-4 py-1 text-sm font-semibold cursor-pointer hover:border-white"
                    >Add</button>
                </div>
            ))}
        </section>
    );
};

export default AddSongs;
