import { useEffect, useState } from "react";
import { songsData } from "../assets/assets";
import { PlaylistContext } from "./PlaylistContext";

const storageKey = 'lee-beats:playlists';

// saved as [{ id, name, songs: [{ id: songId, at: time added }] }], newest playlist first
const loadPlaylists = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (!Array.isArray(saved)) return [];
        return saved
            .filter((list) => typeof list?.id === 'string' && typeof list.name === 'string' && Array.isArray(list.songs))
            // drop anything that no longer matches a song
            .map((list) => ({
                ...list,
                songs: list.songs.filter((entry) => songsData.some((song) => song.id === entry?.id)),
            }));
    } catch {
        return [];
    }
};

// "My Playlist #1", "#2" ... using the first number that is free
const nextName = (playlists) => {
    let number = 1;
    while (playlists.some((list) => list.name === `My Playlist #${number}`)) number++;
    return `My Playlist #${number}`;
};

const PlaylistContextProvider = (props) =>{

    const [playlists, setPlaylists] = useState(loadPlaylists);

    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(playlists));
        } catch (err) {
            // storage can be blocked or full; playlists then last until the page is closed
            console.warn("Could not save playlists:", err);
        }
    }, [playlists]);

    const createPlaylist = () =>{
        const id = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
        setPlaylists((current) => [{ id, name: nextName(current), songs: [] }, ...current]);
        return id;
    }

    const changePlaylist = (id, change) =>{
        setPlaylists((current) => current.map((list) => list.id === id ? change(list) : list));
    }

    const renamePlaylist = (id, name) =>{
        const trimmed = name.trim();
        if (trimmed) changePlaylist(id, (list) => ({ ...list, name: trimmed }));
    }

    const deletePlaylist = (id) =>{
        setPlaylists((current) => current.filter((list) => list.id !== id));
    }

    const addSong = (id, songId) =>{
        changePlaylist(id, (list) => list.songs.some((entry) => entry.id === songId)
            ? list
            : { ...list, songs: [...list.songs, { id: songId, at: Date.now() }] });
    }

    const removeSong = (id, songId) =>{
        changePlaylist(id, (list) => ({ ...list, songs: list.songs.filter((entry) => entry.id !== songId) }));
    }

    return(
        <PlaylistContext.Provider value={{ playlists, createPlaylist, renamePlaylist, deletePlaylist, addSong, removeSong }} >
            {props.children}
        </PlaylistContext.Provider>
    )
}
export default PlaylistContextProvider;
