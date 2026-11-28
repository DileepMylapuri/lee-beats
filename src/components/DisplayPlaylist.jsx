import React, { useContext, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { songsData } from '../assets/assets';
import { PlaylistContext } from '../context/PlaylistContext';
import AddSongs from './AddSongs';
import PlaylistCover from './PlaylistCover';
import SongList from './SongList';
import { addedLabel } from './addedLabel';
import { playlistSummary } from './playlistSummary';

const PlaylistView = ({ playlist }) => {
    const { renamePlaylist, deletePlaylist, addSong, removeSong } = useContext(PlaylistContext);
    const navigate = useNavigate();
    const [renaming, setRenaming] = useState(false);
    const [confirming, setConfirming] = useState(false);

    const songs = playlist.songs.map((entry) => songsData.find((song) => song.id === entry.id));
    const summary = playlistSummary(songs);

    const finishRename = (e) => {
        renamePlaylist(playlist.id, e.target.value);
        setRenaming(false);
    };

    const renameKey = (e) => {
        // Escape puts the old name back before leaving the box
        if (e.key === 'Escape') e.target.value = playlist.name;
        if (e.key === 'Enter' || e.key === 'Escape') e.target.blur();
    };

    const remove = () => {
        navigate('/', { replace: true });
        deletePlaylist(playlist.id);
    };

    const smallButton = 'rounded-full border border-[#727272] px-4 py-1 text-sm font-semibold cursor-pointer hover:border-white';

    return (
        <>
            <div className="mt-10 flex gap-8 flex-col md:flex-row md:items-end">
                <PlaylistCover playlist={playlist} className="w-48 h-48 text-6xl" />
                <div className="flex flex-col min-w-0 flex-1">
                    <p>Playlist</p>
                    {renaming
                        ? <input
                            autoFocus
                            defaultValue={playlist.name}
                            maxLength={60}
                            onFocus={(e) => e.target.select()}
                            onBlur={finishRename}
                            onKeyDown={renameKey}
                            aria-label="Playlist name"
                            className="mb-4 w-full rounded bg-[#ffffff21] px-2 text-3xl font-bold outline-none focus:ring-2 focus:ring-white md:text-6xl"
                        />
                        : <h2 className="mb-4 text-3xl font-bold break-words md:text-6xl">{playlist.name}</h2>}
                    <p>
                        {songs.length > 0
                            ? <><b>{summary.count},</b> {summary.length}</>
                            : '0 Songs'}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                        {confirming
                            ? <>
                                <span>Delete this playlist?</span>
                                <button type="button" onClick={remove} className="rounded-full bg-red-600 px-4 py-1 text-sm font-semibold cursor-pointer">Yes, delete</button>
                                <button type="button" onClick={() => setConfirming(false)} className={smallButton}>Cancel</button>
                            </>
                            : <>
                                <button type="button" onClick={() => setRenaming(true)} className={smallButton}>Rename</button>
                                <button type="button" onClick={() => setConfirming(true)} className={smallButton}>Delete</button>
                            </>}
                    </div>
                </div>
            </div>
            {songs.length > 0 && (
                <SongList
                    songs={songs}
                    dateAdded={(song) => addedLabel(playlist.songs.find((entry) => entry.id === song.id).at)}
                    onRemove={(song) => removeSong(playlist.id, song.id)}
                />
            )}
            <AddSongs playlist={playlist} onAdd={(song) => addSong(playlist.id, song.id)} />
        </>
    );
};

const DisplayPlaylist = () => {
    const { playlistId } = useParams();
    const { playlists } = useContext(PlaylistContext);
    const playlist = playlists.find((list) => list.id === playlistId);

    if (!playlist) {
        return <p className="mt-6 text-[#a7a7a7]">Playlist not found.</p>;
    }

    // the key resets rename / delete state when another playlist is opened
    return <PlaylistView key={playlist.id} playlist={playlist} />;
};

export default DisplayPlaylist;
