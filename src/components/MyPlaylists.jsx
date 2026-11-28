import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlaylistContext } from '../context/PlaylistContext';
import PlaylistCover from './PlaylistCover';

// the listener's own playlists, used in the sidebar and on the phone home page
const MyPlaylists = () => {
    const { playlists } = useContext(PlaylistContext);
    const navigate = useNavigate();

    return playlists.map((playlist) => (
        <button
            key={playlist.id}
            type="button"
            onClick={() => navigate(`/playlist/${playlist.id}`)}
            className="flex w-full items-center gap-3 p-2 rounded text-left cursor-pointer hover:bg-[#ffffff26]"
        >
            <PlaylistCover playlist={playlist} className="w-10 h-10" />
            <span className="min-w-0">
                <span className="block truncate text-sm font-medium">{playlist.name}</span>
                <span className="block text-xs text-[#a7a7a7]">{playlist.songs.length} {playlist.songs.length === 1 ? 'song' : 'songs'}</span>
            </span>
        </button>
    ));
};

export default MyPlaylists;
