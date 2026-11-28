import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { PlaylistContext } from '../context/PlaylistContext';

// makes an empty playlist and opens it
export const useCreatePlaylist = () => {
    const { createPlaylist } = useContext(PlaylistContext);
    const navigate = useNavigate();

    return () => navigate(`/playlist/${createPlaylist()}`);
};
