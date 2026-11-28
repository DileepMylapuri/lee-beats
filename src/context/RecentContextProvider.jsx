import { useEffect, useState } from "react";
import { songsData } from "../assets/assets";
import { RecentContext } from "./RecentContext";

const storageKey = 'lee-beats:recent';
const limit = 8;

// saved as a list of song ids, most recently played first
const loadRecent = () => {
    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (!Array.isArray(saved)) return [];
        // drop repeats and anything that no longer matches a song
        return [...new Set(saved)]
            .filter((id) => songsData.some((song) => song.id === id))
            .slice(0, limit);
    } catch {
        return [];
    }
};

const RecentContextProvider = (props) =>{

    const [recentIds, setRecentIds] = useState(loadRecent);

    useEffect(() => {
        try {
            localStorage.setItem(storageKey, JSON.stringify(recentIds));
        } catch (err) {
            // storage can be blocked or full; the list then lasts until the page is closed
            console.warn("Could not save recently played songs:", err);
        }
    }, [recentIds]);

    const addRecent = (id) =>{
        setRecentIds((current) => current[0] === id
            ? current
            : [id, ...current.filter((item) => item !== id)].slice(0, limit));
    }

    return(
        <RecentContext.Provider value={{ recentIds, addRecent }} >
            {props.children}
        </RecentContext.Provider>
    )
}
export default RecentContextProvider;
