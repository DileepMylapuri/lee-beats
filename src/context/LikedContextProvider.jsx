import { useEffect, useState } from "react";
import { songsData } from "../assets/assets";
import { LikedContext } from "./LikedContext";

const storageKey = 'lee-beats:liked';

// likes are saved as [{ id: songId, at: time liked }], newest first
const loadLikes = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (!Array.isArray(saved)) return [];
        // drop anything that no longer matches a song
        return saved.filter((like) => songsData.some((song) => song.id === like?.id));
    } catch {
        return [];
    }
};

const LikedContextProvider = (props) =>{

    const [likes, setLikes] = useState(loadLikes);

    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(likes));
        } catch (err) {
            // storage can be blocked or full; likes then last until the page is closed
            console.warn("Could not save liked songs:", err);
        }
    }, [likes]);

    const isLiked = (id) => likes.some((like) => like.id === id);

    const toggleLike = (id) =>{
        setLikes((current) => current.some((like) => like.id === id)
            ? current.filter((like) => like.id !== id)
            : [{ id, at: Date.now() }, ...current]);
    }

    return(
        <LikedContext.Provider value={{ likes, isLiked, toggleLike }} >
            {props.children}
        </LikedContext.Provider>
    )
}
export default LikedContextProvider;
